// The 3D view of the building. It only draws and reports clicks; it knows nothing about scoring.
// All geometry is simple boxes and cylinders built from the data file.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function webglAvailable() {
  try { const c = document.createElement('canvas'); return Boolean(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}

export function createViewer(host, { elements, disciplines, onPick, onHover }) {
  const colourOf = Object.fromEntries(disciplines.map((d) => [d.id, d]));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#F2F4F7');
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 400);
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  host.append(renderer.domElement);
  renderer.domElement.setAttribute('aria-label', '3D model of the building. Drag to turn, scroll to zoom, click a clash to report it.');

  scene.add(new THREE.AmbientLight(0xffffff, 1.5));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(20, 40, 25); scene.add(sun);
  const fill = new THREE.DirectionalLight(0xffffff, 0.7); fill.position.set(-25, 15, -20); scene.add(fill);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.12;
  controls.maxPolarAngle = Math.PI * 0.62; controls.minDistance = 2; controls.maxDistance = 90;

  const home = { pos: new THREE.Vector3(27, 15, 24), target: new THREE.Vector3(9, 3.2, 6) };
  camera.position.copy(home.pos); controls.target.copy(home.target);

  // ----- Elements -----
  const meshes = new Map(); // element id -> { mesh, edges, el, base }
  const pickable = [];
  const state = { hidden: new Set(), level: 'all', xray: false };

  function build(el) {
    const size = el.max.map((v, k) => v - el.min[k]);
    const centre = el.min.map((v, k) => v + size[k] / 2);
    let geo;
    if (el.shape === 'pipe') {
      const i = 'xyz'.indexOf(el.axis);
      geo = new THREE.CylinderGeometry(el.diameter / 2, el.diameter / 2, size[i], 20);
      if (el.axis === 'x') geo.rotateZ(Math.PI / 2);
      if (el.axis === 'z') geo.rotateX(Math.PI / 2);
    } else geo = new THREE.BoxGeometry(size[0], size[1], size[2]);
    const d = colourOf[el.discipline];
    const slab = el.kind === 'slab';
    const see = slab || d.translucent;
    const mat = new THREE.MeshStandardMaterial({
      color: slab ? '#EAECF0' : d.colour, roughness: 0.85, metalness: 0,
      transparent: true, opacity: slab ? 0.28 : d.translucent ? 0.32 : 1, depthWrite: !see,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...centre);
    mesh.userData.id = el.id;
    mesh.renderOrder = see ? 2 : 1;
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({ color: slab ? '#98A2B3' : '#1D2939', transparent: true, opacity: slab ? 0.5 : 0.35 }));
    mesh.add(edges);
    scene.add(mesh);
    meshes.set(el.id, { mesh, el, mat, baseOpacity: mat.opacity, baseColour: mat.color.clone(), see, home: mesh.position.clone() });
    pickable.push(mesh);
  }
  elements.forEach(build);

  function applyVisibility() {
    for (const { mesh, el, mat, baseOpacity, see } of meshes.values()) {
      const levelOk = state.level === 'all' || el.levels.includes(state.level);
      mesh.visible = levelOk && !state.hidden.has(el.discipline);
      const ghost = state.xray && el.discipline === 'structure';
      mat.opacity = ghost ? Math.min(baseOpacity, 0.12) : baseOpacity;
      mat.depthWrite = !(see || ghost);
      mesh.renderOrder = see || ghost ? 2 : 1;
    }
    for (const m of markers.values()) m.group.visible = state.level === 'all' || m.levels.includes(state.level);
    dirty = true;
  }

  // ----- Clash markers -----
  const markers = new Map();
  const markerColour = { open: '#FDB022', resolved: '#12B76A', hint: '#7A5AF8' };
  function setMarker(id, at, status, levels = []) {
    let m = markers.get(id);
    if (!m) {
      const group = new THREE.Group();
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 14), new THREE.MeshBasicMaterial({ depthTest: false, transparent: true }));
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.52, 40), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, depthTest: false, transparent: true }));
      ball.renderOrder = 10; ring.renderOrder = 10;
      group.add(ball, ring); group.position.set(...at);
      scene.add(group);
      m = { group, ball, ring, levels }; markers.set(id, m);
    }
    m.ball.material.color.set(markerColour[status]); m.ring.material.color.set(markerColour[status]);
    m.status = status;
    applyVisibility();
  }
  function removeMarker(id) { const m = markers.get(id); if (m) { scene.remove(m.group); markers.delete(id); dirty = true; } }

  // A soft pulsing ring that says "look around here" without giving the exact spot away.
  let hint = null;
  function showHint(at, radius = 2.6) {
    clearHint();
    const ring = new THREE.Mesh(new THREE.RingGeometry(radius - 0.12, radius, 64), new THREE.MeshBasicMaterial({ color: markerColour.hint, side: THREE.DoubleSide, depthTest: false, transparent: true, opacity: 0.9 }));
    ring.position.set(...at); ring.renderOrder = 11; scene.add(ring);
    hint = { ring, born: performance.now() };
  }
  function clearHint() { if (hint) { scene.remove(hint.ring); hint = null; dirty = true; } }

  // ----- Moving elements when a clash is resolved -----
  function moveElement(id, by) {
    const m = meshes.get(id); if (!m) return;
    m.target = (m.target || m.mesh.position.clone()).add(new THREE.Vector3(...by));
    dirty = true;
  }
  function resetElements() { for (const m of meshes.values()) { m.mesh.position.copy(m.home); m.target = null; } dirty = true; }
  function highlight(ids = []) {
    for (const [id, m] of meshes) {
      const on = ids.includes(id);
      m.mat.emissive.set(on ? '#7A5AF8' : '#000000'); m.mat.emissiveIntensity = on ? 0.55 : 0;
    }
    dirty = true;
  }

  // ----- Camera moves -----
  let flight = null;
  function flyTo(target, distance = 7, { keepDirection = true } = {}) {
    const t = new THREE.Vector3(...target);
    const dir = keepDirection ? camera.position.clone().sub(controls.target).normalize() : home.pos.clone().sub(home.target).normalize();
    if (dir.y < 0.25) { dir.y = 0.25; dir.normalize(); }
    flight = { fromPos: camera.position.clone(), toPos: t.clone().add(dir.multiplyScalar(distance)), fromTarget: controls.target.clone(), toTarget: t, start: performance.now(), ms: reduced ? 1 : 650 };
  }
  function resetView() { flight = { fromPos: camera.position.clone(), toPos: home.pos.clone(), fromTarget: controls.target.clone(), toTarget: home.target.clone(), start: performance.now(), ms: reduced ? 1 : 650 }; }
  function setView(name) {
    const t = home.target.clone();
    const views = { top: [9, 34, 6.01], front: [9, 4, 36], side: [40, 4, 6], corner: home.pos.toArray() };
    flight = { fromPos: camera.position.clone(), toPos: new THREE.Vector3(...views[name]), fromTarget: controls.target.clone(), toTarget: t, start: performance.now(), ms: reduced ? 1 : 650 };
  }
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // ----- Picking -----
  const ray = new THREE.Raycaster(); const mouse = new THREE.Vector2();
  function hits(e) {
    const r = renderer.domElement.getBoundingClientRect();
    mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    return ray.intersectObjects(pickable.filter((m) => m.visible), false);
  }
  let down = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { down = { x: e.clientX, y: e.clientY }; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) return; // it was a drag, not a click
    const list = hits(e);
    // Report everything along the line of the click, so a clash behind a see-through slab still counts.
    onPick?.(list.map((h) => ({ id: h.object.userData.id, point: h.point.toArray() })), e);
  });
  let lastHover = null;
  renderer.domElement.addEventListener('pointermove', (e) => {
    const list = hits(e).filter((h) => meshes.get(h.object.userData.id).el.kind !== 'slab');
    const id = list[0]?.object.userData.id || null;
    if (id !== lastHover) { lastHover = id; renderer.domElement.style.cursor = id ? 'pointer' : 'grab'; }
    onHover?.(id ? meshes.get(id).el : null, e);
  });
  renderer.domElement.addEventListener('pointerleave', () => { lastHover = null; onHover?.(null); });

  // ----- Drawing loop (only redraws when something changed) -----
  let dirty = true;
  controls.addEventListener('change', () => { dirty = true; });
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); dirty = true;
  }
  new ResizeObserver(resize).observe(host); resize();

  function frame(now) {
    if (flight) {
      const t = Math.min(1, (now - flight.start) / flight.ms), k = t * t * (3 - 2 * t);
      camera.position.lerpVectors(flight.fromPos, flight.toPos, k);
      controls.target.lerpVectors(flight.fromTarget, flight.toTarget, k);
      if (t >= 1) flight = null;
      dirty = true;
    }
    for (const m of meshes.values()) {
      if (!m.target) continue;
      m.mesh.position.lerp(m.target, reduced ? 1 : 0.14);
      if (m.mesh.position.distanceTo(m.target) < 0.002) { m.mesh.position.copy(m.target); m.target = null; }
      dirty = true;
    }
    if (hint) {
      const age = (now - hint.born) / 1000;
      hint.ring.quaternion.copy(camera.quaternion);
      hint.ring.material.opacity = reduced ? 0.8 : 0.45 + 0.4 * Math.sin(age * 5);
      if (age > 9) clearHint();
      dirty = true;
    }
    for (const m of markers.values()) m.group.quaternion.copy(camera.quaternion);
    controls.update();
    if (dirty) { renderer.render(scene, camera); dirty = false; }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  return {
    setDiscipline(id, visible) { if (visible) state.hidden.delete(id); else state.hidden.add(id); applyVisibility(); },
    setLevel(level) { state.level = level; applyVisibility(); },
    setXray(on) { state.xray = on; applyVisibility(); },
    setMarker, removeMarker, showHint, clearHint, moveElement, resetElements, highlight, flyTo, resetView, setView,
    // For automated tests: where on the screen is this point of the model?
    project(point) {
      const v = new THREE.Vector3(...point).project(camera);
      const r = renderer.domElement.getBoundingClientRect();
      return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height };
    },
    isMoving: () => Boolean(flight),
  };
}
