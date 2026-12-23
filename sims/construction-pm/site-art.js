// A simple, original drawing of the building that grows stage by stage.
// It is decoration that shows progress; it carries no scoring.
const NS = 'http://www.w3.org/2000/svg';
function el(tag, attrs) { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; }

const LABELS = ['Site cleared', 'Foundations', 'Concrete frame', 'Walls, roof and services', 'Finishes', 'Ready for handover'];

// stage: 0 to 5 (the index of the stage the learner is in)
export function siteArt(stage) {
  const svg = el('svg', { viewBox: '0 0 360 196', role: 'img', 'aria-label': `Drawing of the building: ${LABELS[stage]}`, style: 'width:100%;height:auto;display:block' });
  const add = (tag, attrs) => svg.append(el(tag, attrs));
  const gray = 'var(--gray-300)', dark = 'var(--gray-400)', accent = 'var(--accent-400)', tint = 'var(--accent-100)';
  const x0 = 70, w = 220, ground = 150, floor = 36, cols = [0, 55, 110, 165, 220];

  add('rect', { x: 0, y: ground, width: 360, height: 40, fill: 'var(--gray-100)' });
  add('line', { x1: 0, x2: 360, y1: ground, y2: ground, stroke: dark, 'stroke-width': 2 });

  if (stage === 0) {
    // Hoarding and a site cabin
    for (let i = 0; i < 9; i++) add('rect', { x: x0 + i * 25, y: ground - 22, width: 23, height: 22, fill: '#fff', stroke: gray, 'stroke-width': 2 });
    add('rect', { x: 20, y: ground - 26, width: 38, height: 26, rx: 3, fill: tint, stroke: accent, 'stroke-width': 2 });
  }
  if (stage >= 1) {
    // Excavation (open only while foundations are built) and footings
    if (stage === 1) add('path', { d: `M${x0 - 14} ${ground} L${x0} ${ground + 22} L${x0 + w} ${ground + 22} L${x0 + w + 14} ${ground} Z`, fill: '#fff', stroke: dark, 'stroke-width': 2 });
    for (const c of cols) add('rect', { x: x0 + c - 9, y: ground + 10, width: 18, height: 10, fill: gray });
  }
  if (stage >= 2) {
    // Frame: three storeys of columns and slabs
    for (let f = 0; f < 3; f++) {
      const top = ground - (f + 1) * floor;
      for (const c of cols) add('rect', { x: x0 + c - 3, y: top, width: 6, height: floor, fill: dark });
      add('rect', { x: x0 - 8, y: top - 3, width: w + 16, height: 6, fill: dark });
    }
    add('rect', { x: x0 - 8, y: ground - 3, width: w + 16, height: 6, fill: dark });
  }
  if (stage === 2) {
    // Tower crane
    add('line', { x1: 318, x2: 318, y1: ground, y2: 18, stroke: accent, 'stroke-width': 4 });
    add('line', { x1: 240, x2: 340, y1: 24, y2: 24, stroke: accent, 'stroke-width': 4 });
    add('line', { x1: 262, x2: 262, y1: 24, y2: 50, stroke: accent, 'stroke-width': 2 });
  }
  if (stage >= 3) {
    // Walls and windows
    for (let f = 0; f < 3; f++) for (let b = 0; b < 4; b++) {
      const x = x0 + cols[b] + 3, y = ground - (f + 1) * floor + 3;
      add('rect', { x, y, width: 49, height: floor - 6, fill: stage >= 4 ? '#fff' : 'var(--gray-50)', stroke: gray, 'stroke-width': 1 });
      add('rect', { x: x + 12, y: y + 7, width: 25, height: 15, rx: 2, fill: stage >= 4 ? tint : '#fff', stroke: stage >= 4 ? accent : gray, 'stroke-width': 2 });
    }
  }
  if (stage === 3) add('rect', { x: x0 + 10, y: ground - 3 * floor - 14, width: 60, height: 8, fill: 'var(--blue-600)' }); // plant arriving on the roof
  if (stage >= 4) {
    add('rect', { x: x0 + 96, y: ground - 26, width: 28, height: 26, fill: accent }); // entrance
    add('rect', { x: x0 - 12, y: ground - 3 * floor - 9, width: w + 24, height: 7, rx: 2, fill: 'var(--gray-500)' }); // roof edge
  }
  if (stage >= 5) {
    for (const x of [28, 328]) { add('rect', { x: x - 2, y: ground - 18, width: 4, height: 18, fill: dark }); add('circle', { cx: x, cy: ground - 26, r: 13, fill: 'var(--teal-400)' }); }
  }
  const t = el('text', { x: 180, y: 191, 'text-anchor': 'middle', 'font-size': 19, 'font-weight': 600, fill: 'var(--gray-600)' });
  t.textContent = LABELS[stage]; svg.append(t);
  return svg;
}
