// Shared screen pieces: page shell, metric strip, pills, toasts, saving.
import { formatValue, formatDelta, deltaTone, isBetter } from './engine.js';

// Small helper to build page elements: h('div', { class: 'card' }, child, child ...)
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v === null || v === undefined) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, v);
  }
  for (const c of children.flat(Infinity)) {
    if (c === null || c === undefined || c === false) continue;
    el.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return el;
}

const ICONS = {
  up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  down: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
  flat: '<path d="M5 12h14"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  alert: '<path d="M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/>',
  cross: '<path d="M18 6 6 18M6 6l12 12"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
  restart: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
};
export function icon(name, size = 16) {
  const span = document.createElement('span');
  span.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  return span.firstChild;
}
const TONE_ICON = { good: 'check', bad: 'alert', warn: 'alert', neutral: 'info', flat: 'flat' };
export function toneIcon(tone, size) { return icon(TONE_ICON[tone] || 'info', size); }

// A small chip such as "+₹ 6 lakh" with an arrow and a good/bad tint.
export function deltaChip(metric, delta, { showLabel = true } = {}) {
  const tone = deltaTone(metric, delta);
  const word = tone === 'good' ? 'better' : tone === 'bad' ? 'worse' : 'no change';
  return h('span', { class: `delta delta--${tone}`, title: `${metric.label}: ${word}` },
    icon(delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat', 13),
    showLabel ? `${metric.short || metric.label} ${formatDelta(metric, delta)}` : formatDelta(metric, delta),
    h('span', { class: 'visually-hidden' }, ` (${word})`));
}

export function effectChips(scenario, effects) {
  const chips = [];
  for (const m of scenario.metrics) {
    if (effects && effects[m.id]) chips.push(deltaChip(m, effects[m.id]));
  }
  return chips;
}

// Page shell: top bar with the simulator name and the "needs SME review" marker.
export function mountShell(scenario, { onRestart, home = '../../index.html' } = {}) {
  document.title = `${scenario.title} · Novatr simulators`;
  if (scenario.track) document.documentElement.dataset.track = scenario.track;
  const metricsHost = h('div', { class: 'metrics', hidden: true }, h('div', { class: 'metrics__row' }));
  const main = h('main', { class: 'page', id: 'main', tabindex: '-1' });
  const top = h('header', { class: 'topbar' },
    h('div', { class: 'topbar__row' },
      h('a', { class: 'brand', href: home, title: 'All simulators' }, h('span', { class: 'brand__mark' }), 'Novatr', h('span', { class: 'brand__sub' }, 'simulators')),
      h('span', { class: 'topbar__title' }, scenario.title),
      h('span', { class: 'topbar__spacer' }),
      h('span', { class: 'pill pill--draft', title: 'The numbers and consequences in this simulation are illustrative and have not yet been checked by a subject expert.' }, 'Draft: needs SME review'),
      onRestart ? h('button', { class: 'btn btn--quiet', type: 'button', onClick: onRestart }, icon('restart', 14), 'Restart') : null),
    metricsHost);
  document.body.replaceChildren(top, main);
  return { main, metricsHost };
}

// The strip of live numbers under the top bar.
export function renderMetrics(host, scenario, run, previous) {
  const row = host.querySelector('.metrics__row');
  row.replaceChildren(...scenario.metrics.filter((m) => !m.hidden).map((m) => {
    const value = run.metrics[m.id];
    const changed = previous && previous[m.id] !== value;
    const note = h('div', { class: 'metric__note' });
    if (typeof m.plan === 'number') {
      const diff = Math.round((value - m.plan) * 100) / 100;
      if (diff === 0) note.append(h('span', { class: 'status status--flat' }, icon('flat', 13), m.onPlanText || 'On plan'));
      else {
        const good = isBetter(m, value, m.plan);
        note.append(h('span', { class: `status status--${good ? 'good' : 'bad'}` }, icon(diff > 0 ? 'up' : 'down', 13),
          `${formatDelta(m, diff)} vs plan`));
      }
    }
    return h('div', { class: `metric${changed ? ' metric--bump' : ''}`, 'data-metric': m.id },
      h('div', { class: 'metric__label' }, m.label),
      h('div', { class: 'metric__value' }, formatValue(m, value)),
      note);
  }));
  host.hidden = false;
}

let toastTimer = null;
export function toast(message, ms = 2600) {
  document.querySelector('.toast')?.remove();
  const t = h('div', { class: 'toast', role: 'status' }, message);
  document.body.append(t);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.remove(), ms);
}

export function confirmDialog({ title, text, confirm = 'Yes', cancel = 'Cancel' }) {
  return new Promise((resolve) => {
    const d = h('dialog', {},
      h('div', { class: 'stack' },
        h('h3', {}, title), h('p', {}, text),
        h('div', { class: 'row', style: 'justify-content:flex-end;margin-top:24px' },
          h('button', { class: 'btn btn--secondary', type: 'button', onClick: () => d.close('no') }, cancel),
          h('button', { class: 'btn', type: 'button', onClick: () => d.close('yes') }, confirm))));
    d.addEventListener('close', () => { const yes = d.returnValue === 'yes'; d.remove(); resolve(yes); });
    document.body.append(d);
    d.showModal();
  });
}

// ---------- Saving (in the learner's own browser only) ----------
const key = (scenario) => `novatr-sim:${scenario.id}:${scenario.version}`;
export function saveRun(scenario, run) {
  try { localStorage.setItem(key(scenario), JSON.stringify(run)); } catch { /* private mode: play without saving */ }
}
export function loadRun(scenario) {
  try {
    const raw = localStorage.getItem(key(scenario));
    if (!raw) return null;
    const run = JSON.parse(raw);
    return run.scenarioId === scenario.id && run.scenarioVersion === scenario.version ? run : null;
  } catch { return null; }
}
export function clearRun(scenario) {
  try { localStorage.removeItem(key(scenario)); } catch { /* nothing to clear */ }
}

export async function loadScenario(url) {
  const res = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Could not load ${url} (${res.status})`);
  return res.json();
}

export function showFatal(error) {
  console.error(error);
  document.body.replaceChildren(h('main', { class: 'page page--narrow' },
    h('div', { class: 'card stack' },
      h('h2', {}, 'This simulation could not start'),
      h('p', {}, 'The content file could not be loaded or has a mistake in it.'),
      h('p', { class: 'muted' }, String(error.message || error)),
      h('p', { class: 'muted' }, 'If you opened this page by double-clicking the file, start it with "npm start" instead (see README).'))));
}

export function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'auto' });
  document.getElementById('main')?.focus({ preventScroll: true });
}

// ---------- Glossary ----------
// A scenario can carry "glossary": { "float": "Spare time ...", ... }. rich() marks the first
// use of each term in a piece of text, so the learner can hover or tab to it for a plain meaning.
const glossaryCache = new WeakMap();
export function rich(text, glossary) {
  if (!text || !glossary || !Object.keys(glossary).length) return text;
  let rx = glossaryCache.get(glossary);
  if (!rx) {
    const terms = Object.keys(glossary).sort((a, b) => b.length - a.length).map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    rx = new RegExp(`(?<![\\w-])(${terms.join('|')})(?![\\w-])`, 'gi');
    glossaryCache.set(glossary, rx);
  }
  const lookup = Object.fromEntries(Object.entries(glossary).map(([k, v]) => [k.toLowerCase(), v]));
  const out = []; const seen = new Set(); let last = 0;
  for (const m of text.matchAll(rx)) {
    const key = m[1].toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(h('span', { class: 'term', tabindex: '0', 'data-def': lookup[key], 'aria-label': `${m[1]}: ${lookup[key]}` }, m[1]));
    last = m.index + m[1].length;
  }
  if (!out.length) return text;
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// ---------- Attempts (kept in the learner's own browser) ----------
const attemptsKey = (id) => `novatr-sim-attempts:${id}`;
export function loadAttempts(id) {
  try { return JSON.parse(localStorage.getItem(attemptsKey(id)) || '[]'); } catch { return []; }
}
export function recordAttempt(id, finishedAt, score, band) {
  const list = loadAttempts(id);
  if (list.some((a) => a.finishedAt === finishedAt)) return list;
  list.push({ finishedAt, score, band });
  try { localStorage.setItem(attemptsKey(id), JSON.stringify(list.slice(-20))); } catch { /* private mode */ }
  return list;
}
