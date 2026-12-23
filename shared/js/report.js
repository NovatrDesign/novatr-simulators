// The end-of-run feedback screen, shared by every simulator.
import { score, insights, result, formatValue, formatDelta, isBetter, findDecision, deltaTone } from './engine.js';
import { h, icon, toneIcon, effectChips, rich, recordAttempt } from './ui.js';

const SVG = 'http://www.w3.org/2000/svg';
function s(tag, attrs = {}, ...children) {
  const el = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.append(...children);
  return el;
}

function scoreRing(value) {
  const r = 62, c = 2 * Math.PI * r;
  const wrap = h('div', { class: 'score-ring', role: 'img', 'aria-label': `Overall score ${value} out of 100` });
  wrap.append(
    s('svg', { viewBox: '0 0 148 148' },
      s('circle', { cx: 74, cy: 74, r, fill: 'none', stroke: 'var(--gray-100)', 'stroke-width': 12 }),
      s('circle', { cx: 74, cy: 74, r, fill: 'none', stroke: 'var(--accent-500)', 'stroke-width': 12, 'stroke-linecap': 'round', 'stroke-dasharray': `${(c * value) / 100} ${c}` })),
    h('div', { class: 'score-ring__num' }, String(value), h('small', {}, 'out of 100')));
  return wrap;
}

// One small line chart per number (never two scales on one chart).
function trendChart(metric, history) {
  const W = 320, H = 132, pad = { l: 8, r: 8, t: 14, b: 22 };
  const values = history.map((p) => p.metrics[metric.id]);
  const all = typeof metric.plan === 'number' ? [...values, metric.plan] : values;
  let lo = Math.min(...all), hi = Math.max(...all);
  if (lo === hi) { lo -= 1; hi += 1; }
  const span = hi - lo; lo -= span * 0.12; hi += span * 0.12;
  const x = (i) => pad.l + (i * (W - pad.l - pad.r)) / Math.max(1, history.length - 1);
  const y = (v) => pad.t + (1 - (v - lo) / (hi - lo)) * (H - pad.t - pad.b);
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `${metric.label} after each stage` });
  svg.append(s('line', { x1: pad.l, x2: W - pad.r, y1: H - pad.b, y2: H - pad.b, stroke: 'var(--gray-200)', 'stroke-width': 1 }));
  if (typeof metric.plan === 'number') {
    svg.append(s('line', { x1: pad.l, x2: W - pad.r, y1: y(metric.plan), y2: y(metric.plan), stroke: 'var(--gray-400)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }));
  }
  svg.append(s('polyline', { points: values.map((v, i) => `${x(i)},${y(v)}`).join(' '), fill: 'none', stroke: 'var(--accent-500)', 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
  const dots = values.map((v, i) => s('circle', { cx: x(i), cy: y(v), r: i === values.length - 1 ? 5 : 3.5, fill: 'var(--accent-500)', stroke: '#fff', 'stroke-width': 2 }));
  svg.append(...dots);
  const first = s('text', { x: pad.l, y: H - 5, 'font-size': 11, fill: 'var(--gray-500)' }); first.textContent = history[0].label;
  const last = s('text', { x: W - pad.r, y: H - 5, 'font-size': 11, fill: 'var(--gray-500)', 'text-anchor': 'end' }); last.textContent = history[history.length - 1].label;
  svg.append(first, last);

  const tip = h('div', { class: 'chart__tip', hidden: true });
  const wrap = h('div', { class: 'chart' }, svg, tip);
  const guide = s('line', { y1: pad.t, y2: H - pad.b, stroke: 'var(--gray-300)', 'stroke-width': 1, visibility: 'hidden' });
  svg.insertBefore(guide, svg.firstChild);
  function show(i) {
    const rect = svg.getBoundingClientRect();
    guide.setAttribute('x1', x(i)); guide.setAttribute('x2', x(i)); guide.setAttribute('visibility', 'visible');
    tip.replaceChildren(h('b', {}, formatValue(metric, values[i])), history[i].label);
    tip.style.left = `${(x(i) / W) * rect.width}px`;
    tip.style.top = `${(y(values[i]) / H) * rect.height}px`;
    tip.hidden = false;
  }
  svg.addEventListener('pointermove', (e) => {
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    let best = 0;
    values.forEach((_, i) => { if (Math.abs(x(i) - px) < Math.abs(x(best) - px)) best = i; });
    show(best);
  });
  svg.addEventListener('pointerleave', () => { tip.hidden = true; guide.setAttribute('visibility', 'hidden'); });
  return wrap;
}

function metricTile(scenario, run, metric, scores) {
  const value = run.metrics[metric.id];
  const tile = h('div', { class: 'card card--flat stack' });
  tile.append(h('div', { class: 'kicker' }, metric.label), h('div', { class: 'result-tile__value' }, formatValue(metric, value)));
  if (typeof metric.plan === 'number') {
    const diff = Math.round((value - metric.plan) * 100) / 100;
    const tone = diff === 0 ? 'flat' : isBetter(metric, value, metric.plan) ? 'good' : 'bad';
    tile.append(h('div', { class: `status status--${tone}` }, icon(diff > 0 ? 'up' : diff < 0 ? 'down' : 'flat', 14),
      diff === 0 ? `On plan (${formatValue(metric, metric.plan)})` : `${formatDelta(metric, diff)} against the plan of ${formatValue(metric, metric.plan)}`));
  }
  if (run.history.length > 1) {
    tile.append(trendChart(metric, run.history),
      h('div', { class: 'legend' }, h('span', {}, h('i'), 'Your project'), typeof metric.plan === 'number' ? h('span', {}, h('i', { class: 'plan' }), 'Plan') : null));
  }
  if (metric.scoring) {
    tile.append(h('div', {}, h('div', { class: 'row row--between muted' }, h('span', {}, 'Score for this measure'), h('strong', {}, `${scores.perMetric[metric.id]} / 100`)),
      h('div', { class: 'meter' }, h('i', { style: `width:${scores.perMetric[metric.id]}%` }))));
  }
  return tile;
}

function historyTable(scenario, run) {
  const ms = scenario.metrics.filter((m) => !m.hidden);
  return h('table', { class: 'data' },
    h('thead', {}, h('tr', {}, h('th', {}, 'After'), ms.map((m) => h('th', { class: 'num' }, m.label)))),
    h('tbody', {}, run.history.map((p) => h('tr', {}, h('td', {}, p.label), ms.map((m) => h('td', { class: 'num' }, formatValue(m, p.metrics[m.id])))))));
}

function download(name, text, type) {
  const a = h('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name });
  document.body.append(a); a.click(); a.remove();
}

// Renders the whole report into `main`. `extraSections` lets a simulator add its own blocks.
export function renderReport(main, scenario, run, { onRestart, extraSections = [] } = {}) {
  const scores = score(scenario, run);
  const res = result(scenario, run);
  const events = run.log.filter((e) => e.type === 'event' && (Object.keys(e.effects).length || e.because.length));
  const decisions = run.log.filter((e) => e.type === 'decision');
  const tips = insights(scenario, run);
  const report = scenario.report || {};
  const T = (text) => rich(text, scenario.glossary);
  const attempts = run.finishedAt ? recordAttempt(scenario.id, run.finishedAt, scores.overall, scores.band?.label) : [];

  const hero = h('section', { class: 'card card--accent' },
    h('div', { class: 'score-hero' }, scoreRing(scores.overall),
      h('div', { class: 'stack' },
        h('div', { class: 'kicker' }, report.kicker || 'Your report'),
        h('h1', {}, scores.band ? scores.band.label : 'Run complete'),
        h('p', { class: 'lead' }, scores.band ? scores.band.text : ''),
        attempts.length > 1 ? h('div', { class: 'attempts muted' }, 'Your attempts so far:', attempts.map((a, i) => h('span', { class: 'chip', title: a.band || '' }, `${i + 1}: ${a.score}`))) : null,
        h('div', { class: 'row no-print' },
          h('button', { class: 'btn', type: 'button', onClick: onRestart }, icon('restart', 16), 'Play again'),
          h('button', { class: 'btn btn--secondary', type: 'button', onClick: () => window.print() }, 'Print or save as PDF'),
          h('button', { class: 'btn btn--quiet', type: 'button', onClick: () => download(`${scenario.id}-result.json`, JSON.stringify(res, null, 2), 'application/json') }, 'Download result file')))));

  const tiles = h('section', { class: 'stack' },
    h('h2', {}, report.metricsTitle || 'How the project ended'),
    h('div', { class: scenario.metrics.filter((m) => !m.hidden).length % 3 === 0 ? 'grid-3' : 'grid-2' }, scenario.metrics.filter((m) => !m.hidden).map((m) => metricTile(scenario, run, m, scores))),
    run.history.length > 1 ? h('details', {}, h('summary', {}, 'Show these numbers as a table'), historyTable(scenario, run)) : null);

  const causes = h('section', { class: 'stack' },
    h('h2', {}, report.causesTitle || 'What your choices caused'),
    events.length ? events.map((e) => h('div', { class: `outcome outcome--${e.tone}` },
      h('div', { class: 'outcome__head' }, h('span', { class: 'pill pill--neutral' }, e.roundTitle), h('span', { class: 'outcome__title' }, e.title)),
      h('p', {}, T(e.text)),
      e.because.length ? h('div', { class: 'outcome__because' }, e.because.map((c, i) => h('div', {}, i === 0 ? 'Because earlier you chose: ' : 'and: ', h('strong', {}, c.optionLabel), ` (${c.decisionTitle})`))) : null,
      h('div', { class: 'effects' }, effectChips(scenario, e.effects))))
      : h('p', {}, 'No events were triggered in this run.'));

  const tipsSection = tips.length ? h('section', { class: 'stack' },
    h('h2', {}, report.insightsTitle || 'What to take away'),
    tips.map((t) => h('div', { class: `insight insight--${t.tone || 'neutral'}` }, toneIcon(t.tone || 'neutral', 22), h('div', {}, h('strong', {}, t.title), h('p', {}, T(t.text)))))) : null;

  const review = decisions.length ? h('section', { class: 'stack' },
    h('h2', {}, report.reviewTitle || 'Your decisions, one by one'),
    h('div', { class: 'card card--flat' }, decisions.map((d) => {
      const found = findDecision(scenario, d.id);
      const others = found ? found.decision.options.filter((o) => o.id !== d.optionId) : [];
      return h('div', { class: 'review-item stack' },
        h('div', { class: 'row' }, d.category ? h('span', { class: 'pill' }, d.category) : null, h('span', { class: 'muted' }, d.roundTitle)),
        h('h4', {}, d.title),
        h('p', {}, d.lead || 'You chose: ', h('strong', { style: 'color:var(--text-main)' }, d.optionLabel)),
        d.feedback ? h('p', {}, T(d.feedback)) : null,
        h('div', { class: 'effects' }, effectChips(scenario, d.effects)),
        others.length ? h('details', {}, h('summary', {}, 'See the other options'),
          h('div', { class: 'stack' }, others.map((o) => h('div', {}, h('strong', {}, o.label), o.feedback ? h('p', {}, o.feedback) : null)))) : null);
    }))) : null;

  const reflect = report.reflection ? h('section', { class: 'sticky stack' },
    h('div', { class: 'kicker', style: 'color:var(--gray-700)' }, 'Food for thought'),
    h('p', { class: 'hand' }, report.reflection)) : null;

  main.className = 'page';
  main.replaceChildren(h('div', { class: 'stack-lg' }, hero, tiles, ...extraSections, causes, tipsSection, reflect, review,
    h('p', { class: 'sme-note' }, 'Draft content. Every number, rule and consequence in this simulation is illustrative and needs review by a subject expert before learners see it.')));

  // Tell a host page (for example the learning platform) that the run is complete.
  try { if (window.parent && window.parent !== window) window.parent.postMessage(res, '*'); } catch { /* no host page */ }
  window.dispatchEvent(new CustomEvent('novatr-sim-complete', { detail: res }));
  return res;
}

export { deltaTone };
