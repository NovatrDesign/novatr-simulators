// Turns the BIM coordination data file into (1) a list of simple 3D elements and
// (2) a scenario the shared engine can run. Pure logic: used by the page, the checker and the tests.
//
// Units are metres. X runs along the building, Z across it, Y is up.

const r3 = (n) => Math.round(n * 1000) / 1000;

function box(id, name, discipline, levels, min, max, extra = {}) {
  return { id, name, discipline, levels, shape: 'box', min: min.map(r3), max: max.map(r3), ...extra };
}

// Builds the concrete frame (slabs, columns, beams) from the grid in the data file,
// so nobody has to type every column by hand.
function structure(s) {
  const out = [];
  const xs = s.gridX, zs = s.gridZ;
  const x0 = xs[0] - s.slabOverhang, x1 = xs[xs.length - 1] + s.slabOverhang;
  const z0 = zs[0] - s.slabOverhang, z1 = zs[zs.length - 1] + s.slabOverhang;
  const letters = 'ABCDEFGH';
  s.floors.forEach((f, i) => {
    const below = s.floors[i - 1], above = s.floors[i + 1];
    const levels = [below?.level, above ? f.level : null].filter(Boolean);
    out.push(box(`slab-${f.id}`, `${f.name} slab`, 'structure', levels.length ? levels : [f.level], [x0, f.top - s.slabThickness, z0], [x1, f.top, z1], { kind: 'slab' }));
    if (!below) return;
    const lv = [below.level];
    const c = s.columnSize / 2, b = s.beamWidth / 2;
    xs.forEach((x, xi) => zs.forEach((z, zi) => {
      out.push(box(`col-${below.level}-${letters[xi]}${zi + 1}`, `Column ${letters[xi]}${zi + 1}, ${below.name.toLowerCase()}`, 'structure', lv, [x - c, below.top, z - c], [x + c, f.top - s.slabThickness, z + c], { kind: 'column' }));
    }));
    zs.forEach((z, zi) => { for (let xi = 0; xi < xs.length - 1; xi++) {
      out.push(box(`beam-${below.level}-x-${letters[xi]}${zi + 1}`, `Beam on grid ${zi + 1}, above ${below.name.toLowerCase()}`, 'structure', lv, [xs[xi], f.top - s.beamDepth, z - b], [xs[xi + 1], f.top, z + b], { kind: 'beam' }));
    } });
    xs.forEach((x, xi) => { for (let zi = 0; zi < zs.length - 1; zi++) {
      out.push(box(`beam-${below.level}-z-${letters[xi]}${zi + 1}`, `Beam on grid ${letters[xi]}, above ${below.name.toLowerCase()}`, 'structure', lv, [x - b, f.top - s.beamDepth, zs[zi]], [x + b, f.top, zs[zi + 1]], { kind: 'beam' }));
    } });
  });
  return out;
}

// A service element in the data file is either a box (duct, tray, unit) or a pipe.
//   box:  { "shape": "box",  "from": [x,y,z], "to": [x,y,z] }            two opposite corners
//   pipe: { "shape": "pipe", "axis": "x", "start": [x,y,z], "length": 8, "diameter": 0.15 }   start is the centre of one end
function service(e) {
  const levels = e.levels || [e.level];
  if (e.shape === 'pipe') {
    const i = 'xyz'.indexOf(e.axis), rad = e.diameter / 2;
    const min = e.start.map((v, k) => (k === i ? v : v - rad));
    const max = e.start.map((v, k) => (k === i ? v + e.length : v + rad));
    return { ...e, levels, min: min.map(r3), max: max.map(r3) };
  }
  const min = e.from.map((v, k) => Math.min(v, e.to[k])), max = e.from.map((v, k) => Math.max(v, e.to[k]));
  return { ...e, shape: 'box', levels, min: min.map(r3), max: max.map(r3) };
}

export function buildElements(raw) {
  return [...structure(raw.structure), ...raw.elements.map(service)];
}

export function moved(el, by) {
  return { ...el, min: el.min.map((v, k) => r3(v + by[k])), max: el.max.map((v, k) => r3(v + by[k])) };
}

// How far two boxes overlap on their tightest axis. Zero or less means they do not overlap.
export function overlap(a, b) {
  return Math.min(...[0, 1, 2].map((k) => Math.min(a.max[k], b.max[k]) - Math.max(a.min[k], b.min[k])));
}

const MISSED = 'missed';
export const isMissed = (optionId) => optionId === MISSED;

// The engine sees: one "review" round where each clash is a decision, then a "site" round
// where each clash can cause an event during construction.
export function toEngineScenario(raw) {
  const decisions = raw.clashes.map((c) => ({
    id: c.id, category: [c.type, c.clashKind].filter(Boolean).join(', '), title: c.title, context: c.description,
    options: [
      ...c.options.map((o) => ({
        id: o.id, label: o.label, detail: o.detail, result: o.result, feedback: o.feedback,
        effects: { ...(o.effects || {}), resolved: 1 }, setFlags: o.setFlags,
      })),
      { id: MISSED, label: 'Not found during the review', lead: 'What happened: ', result: '', feedback: 'This clash was still in the model when the review closed, so nobody decided how to deal with it.', effects: {}, setFlags: [`missed.${c.id}`] },
    ],
  }));
  const events = raw.clashes.map((c) => ({
    id: `site-${c.id}`, title: c.siteTitle || c.title,
    variants: [
      { id: MISSED, when: `missed.${c.id}`, tone: 'bad', text: c.ifMissed.text, effects: c.ifMissed.effects, because: [c.id] },
      ...c.options.filter((o) => o.onSite).map((o) => ({ id: o.id, when: { chose: `${c.id}:${o.id}` }, tone: o.onSite.tone || 'bad', text: o.onSite.text, effects: o.onSite.effects, because: [c.id] })),
    ],
  }));
  return {
    id: raw.id, version: raw.version, title: raw.title, reviewStatus: raw.reviewStatus, track: raw.track,
    roundWord: 'Stage', metrics: raw.metrics, intro: raw.intro,
    rounds: [
      { id: 'review', title: 'Coordination review', short: 'Review', decisions, events: [] },
      { id: 'site', title: 'Construction', short: 'Construction', decisions: [], events: [...events, ...(raw.siteEvents || [])] },
    ],
    report: raw.report, glossary: raw.glossary,
  };
}

// Checks the geometry and the clash list. Returns problems (must fix) and notes.
export function validateBuilding(raw) {
  const errors = [], warnings = [];
  const els = buildElements(raw);
  const byId = new Map();
  for (const e of els) { if (byId.has(e.id)) errors.push(`element "${e.id}" appears twice`); byId.set(e.id, e); }
  const disciplines = new Set(raw.disciplines.map((d) => d.id));
  for (const e of els) if (!disciplines.has(e.discipline)) errors.push(`element "${e.id}" has an unknown discipline "${e.discipline}"`);

  const declared = new Set();
  for (const c of raw.clashes) {
    const w = `clash "${c.id}"`;
    for (const k of ['id', 'type', 'title', 'description', 'elements', 'at', 'options', 'ifMissed']) if (c[k] === undefined) errors.push(`${w}: "${k}" is missing`);
    if (!Array.isArray(c.elements) || c.elements.length !== 2) { errors.push(`${w}: needs exactly two elements`); continue; }
    const [a, b] = c.elements.map((id) => byId.get(id));
    if (!a || !b) { errors.push(`${w}: names an element that does not exist (${c.elements.join(', ')})`); continue; }
    declared.add([a.id, b.id].sort().join('|'));
    if (overlap(a, b) <= 0) errors.push(`${w}: the two elements do not actually overlap in the model`);
    const near = (e) => [0, 1, 2].every((k) => c.at[k] >= e.min[k] - 0.3 && c.at[k] <= e.max[k] + 0.3);
    if (!near(a) || !near(b)) errors.push(`${w}: the "at" point is not where the two elements meet`);
    for (const o of c.options || []) {
      const ow = `${w} › option "${o.id}"`;
      let pa = a, pb = b;
      for (const m of o.moves || []) {
        if (!byId.has(m.element)) { errors.push(`${ow}: moves an element that does not exist ("${m.element}")`); continue; }
        if (m.element === a.id) pa = moved(pa, m.by);
        if (m.element === b.id) pb = moved(pb, m.by);
      }
      const stillClashing = overlap(pa, pb) > 0;
      if (o.moves && stillClashing) errors.push(`${ow}: after its move the two elements still overlap`);
      // A move must not push the element into something else.
      for (const m of o.moves || []) {
        const me = byId.get(m.element); if (!me) continue;
        const after = moved(me, m.by);
        const alsoMoved = new Set((o.moves || []).map((x) => x.element));
        for (const other of els) {
          if (other.id === me.id || alsoMoved.has(other.id) || other.discipline === me.discipline) continue;
          const pair = [me.id, other.id].sort().join('|');
          if (overlap(after, other) > 0.001 && !raw.clashes.some((x) => [...x.elements].sort().join('|') === pair)) warnings.push(`${ow}: after its move "${me.id}" overlaps "${other.id}"`);
        }
      }
    }
  }
  // Any overlap between different disciplines that is not in the clash list is probably a modelling slip.
  for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) {
    const a = els[i], b = els[j];
    if (a.discipline === b.discipline) continue;
    if (overlap(a, b) > 0.001 && !declared.has([a.id, b.id].sort().join('|'))) errors.push(`"${a.id}" and "${b.id}" overlap in the model but are not in the clash list`);
  }
  return { errors, warnings };
}

// The small box where two clashing elements overlap, grown a little so it is easy to click.
export function clashRegion(a, b, grow = 0.45) {
  return {
    min: [0, 1, 2].map((k) => Math.max(a.min[k], b.min[k]) - grow),
    max: [0, 1, 2].map((k) => Math.min(a.max[k], b.max[k]) + grow),
  };
}
export const inside = (p, box) => [0, 1, 2].every((k) => p[k] >= box.min[k] && p[k] <= box.max[k]);
