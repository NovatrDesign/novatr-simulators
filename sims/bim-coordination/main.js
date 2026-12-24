// BIM coordination simulation: find clashes in a 3D model, resolve each, then see construction.
import { newRun, choose, runEvents, closeRound, finish, formatValue } from '../../shared/js/engine.js';
import { h, icon, mountShell, renderMetrics, effectChips, saveRun, loadRun, clearRun, loadScenario, showFatal, confirmDialog, toast, scrollTop, rich } from '../../shared/js/ui.js';
import { renderReport } from '../../shared/js/report.js';
import { buildElements, toEngineScenario, clashRegion, inside, isMissed } from './model.js';
import { createViewer, webglAvailable } from './viewer.js';

let raw, scenario, elements, byId, run, shell, viewer = null, selected = null, pendingOption = null;

async function start() {
  try { raw = await loadScenario('./scenario.json'); } catch (e) { showFatal(e); return; }
  scenario = toEngineScenario(raw);
  elements = buildElements(raw);
  byId = new Map(elements.map((e) => [e.id, e]));
  for (const c of raw.clashes) c.region = clashRegion(byId.get(c.elements[0]), byId.get(c.elements[1]));
  run = loadRun(scenario) || fresh();
  shell = mountShell(scenario, { onRestart: restart });
  render();
  window.simDebug = { raw, getRun: () => run, getViewer: () => viewer };
}

function fresh() {
  const r = newRun(scenario);
  r.extra = { found: [], hinted: [], hintsUsed: 0, missedClicks: 0, listMode: false };
  return r;
}
const save = () => saveRun(scenario, run);
const T = (text) => rich(text, raw.glossary);
const clash = (id) => raw.clashes.find((c) => c.id === id);
const isFound = (id) => run.extra.found.includes(id);
const isResolved = (id) => Boolean(run.choices[id]);
const levelsOf = (c) => [...new Set(c.elements.flatMap((id) => byId.get(id).levels))];

async function restart() {
  if (run.stage === 'review') {
    const yes = await confirmDialog({ title: 'Start again?', text: 'Your progress in this run will be cleared.', confirm: 'Start again' });
    if (!yes) return;
  }
  clearRun(scenario); run = fresh(); selected = null; pendingOption = null; viewer = null; render();
}

function render() {
  document.body.classList.toggle('is-workspace', run.stage === 'review');
  if (run.stage === 'intro') renderIntro();
  else if (run.stage === 'review') renderWorkspace();
  else if (run.stage === 'site') renderSite();
  else { shell.metricsHost.hidden = true; renderReport(shell.main, scenario, run, { onRestart: restart, extraSections: [comparison()] }); }
}

// ---------- Intro ----------
function renderIntro() {
  const intro = raw.intro;
  shell.metricsHost.hidden = true;
  shell.main.className = 'page page--narrow'; shell.main.style.cssText = '';
  shell.main.replaceChildren(h('div', { class: 'stack-lg' },
    h('div', { class: 'stack' }, h('div', { class: 'kicker' }, intro.kicker), h('h1', {}, raw.title), h('p', { class: 'lead' }, intro.lead)),
    h('div', { class: 'card card--tint stack' }, h('h3', {}, intro.roleTitle), h('p', {}, T(intro.role))),
    h('div', { class: 'grid-3' }, intro.facts.map((f) => h('div', { class: 'card card--flat' }, h('div', { class: 'kicker' }, f.label), h('div', { class: 'result-tile__value' }, f.value), h('p', { class: 'muted' }, f.note)))),
    h('div', { class: 'card stack' }, h('h3', {}, 'How it works'), h('ol', { style: 'margin:0;padding-left:20px;color:var(--text-secondary)' }, intro.howItWorks.map((t) => h('li', { style: 'margin-top:6px' }, t)))),
    h('div', { class: 'row' },
      h('button', { class: 'btn', id: 'start', type: 'button', onClick: () => { run.stage = 'review'; run.startedAt = Date.now(); save(); render(); } }, intro.startLabel, icon('arrow', 16)),
      h('span', { class: 'muted' }, intro.duration))));
}

// ---------- Workspace ----------
let panelHost = null;
function renderWorkspace() {
  renderMetrics(shell.metricsHost, scenario, run);
  const viewport = h('div', { class: 'viewport' });
  panelHost = h('aside', { class: 'panel', 'aria-label': 'Clashes' });
  shell.main.className = ''; shell.main.style.cssText = 'padding:0;max-width:none';
  shell.main.replaceChildren(h('div', { class: 'workspace' }, viewport, panelHost));
  const chrome = document.querySelector('.topbar').offsetHeight;
  document.documentElement.style.setProperty('--chrome', `${chrome}px`);

  if (!webglAvailable()) {
    run.extra.listMode = true;
    for (const c of raw.clashes) if (!isFound(c.id)) run.extra.found.push(c.id);
    viewport.append(h('div', { class: 'empty', style: 'margin:48px' }, h('h3', {}, 'The 3D view is not available in this browser'), h('p', {}, 'You can still review every clash from the list on the right. To see the model, open this page in a current version of Chrome, Edge, Firefox or Safari.')));
    renderPanel(); return;
  }

  const tip = h('div', { class: 'hover-tip', hidden: true });
  viewer = createViewer(viewport, {
    elements, disciplines: raw.disciplines,
    onPick: handlePick,
    onHover: (el, e) => {
      if (!el) { tip.hidden = true; return; }
      const r = viewport.getBoundingClientRect();
      tip.replaceChildren(h('b', {}, el.name), raw.disciplines.find((d) => d.id === el.discipline).label);
      tip.style.left = `${e.clientX - r.left}px`; tip.style.top = `${e.clientY - r.top}px`; tip.hidden = false;
    },
  });

  // Controls over the model
  const seg = (label, items, onPick, current) => {
    const group = h('div', { class: 'toolgroup', role: 'group', 'aria-label': label }, h('span', { class: 'toolgroup__label' }, label));
    items.forEach(([id, text]) => group.append(h('button', { class: 'tool', type: 'button', 'data-tool': `${label}:${id}`, 'aria-pressed': current === undefined ? null : String(id === current), onClick: (e) => {
      if (current !== undefined) group.querySelectorAll('.tool').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
      onPick(id);
    } }, text)));
    return group;
  };
  const xray = h('button', { class: 'tool', type: 'button', 'aria-pressed': 'false', 'data-tool': 'xray', onClick: (e) => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', String(on)); viewer.setXray(on); } }, 'See through structure');
  viewport.append(
    h('div', { class: 'overlay overlay--top' },
      seg('Show', [['all', 'Whole building'], ...raw.levels.map((l) => [l.id, l.label])], (id) => viewer.setLevel(id), 'all'),
      seg('View', [['corner', 'Corner'], ['top', 'Top'], ['front', 'Front'], ['side', 'Side']], (id) => viewer.setView(id)),
      h('div', { class: 'toolgroup' }, xray)),
    h('div', { class: 'overlay overlay--bottom' },
      h('div', { class: 'legend-box' }, h('div', { class: 'legend-box__title' }, 'Show or hide'),
        raw.disciplines.map((d) => h('label', { class: 'legend-item' },
          h('input', { type: 'checkbox', checked: true, 'data-discipline': d.id, onChange: (e) => viewer.setDiscipline(d.id, e.target.checked) }),
          h('span', { class: 'swatch', style: `background:${d.colour}${d.translucent ? '80' : ''}` }), d.label)))),
    h('div', { class: 'help-tip' }, 'Drag to turn · Scroll to zoom · Right-drag to move · Click a clash to report it'),
    tip);

  // Put back anything from a saved run.
  for (const id of run.extra.found) {
    const c = clash(id);
    viewer.setMarker(id, c.at, isResolved(id) ? 'resolved' : 'open', levelsOf(c));
    const opt = c.options.find((o) => o.id === run.choices[id]);
    for (const m of opt?.moves || []) viewer.moveElement(m.element, m.by);
  }
  renderPanel();
}

function handlePick(hits) {
  if (!hits.length) return;
  viewer.clearHint();
  // Is the click on a place where two elements of a clash meet?
  for (const hit of hits) {
    const c = raw.clashes.find((x) => x.elements.includes(hit.id) && inside(hit.point, x.region) && !(isFound(x.id) && selected === x.id));
    if (!c) continue;
    if (!isFound(c.id)) {
      run.extra.found.push(c.id);
      viewer.setMarker(c.id, c.at, 'open', levelsOf(c));
      toast(`Clash found: ${c.title}`);
      save();
    }
    select(c.id);
    return;
  }
  run.extra.missedClicks += 1;
  if (run.extra.missedClicks % 3 === 1) toast('No clash at that spot. Look for two different things passing through each other.');
}

function select(id) {
  selected = id; pendingOption = null;
  const c = clash(id);
  if (viewer) { viewer.highlight(c.elements); viewer.flyTo(c.at, c.radius > 3 ? 14 : 9); }
  renderPanel();
  panelHost.querySelector('.panel__scroll').scrollTop = 0;
}

function useHint() {
  const left = raw.hints - run.extra.hintsUsed;
  const target = raw.clashes.find((c) => !isFound(c.id));
  if (!target) { toast('You have found every clash in this model.'); return; }
  if (left <= 0) return;
  run.extra.hintsUsed += 1; run.extra.hinted.push(target.id); save();
  // Offset the ring a little so the hint shows the area, not the exact point.
  const at = [target.at[0] + 0.8, target.at[1], target.at[2] - 0.6];
  viewer.showHint(at); viewer.flyTo(target.at, 11);
  toast('There is a clash somewhere inside the purple ring.');
  renderPanel();
}

// An accessible way through for anyone who cannot use a mouse on the 3D view.
async function useListMode() {
  const yes = await confirmDialog({ title: 'Review from a list?', text: 'All the clashes will be listed for you, so you skip the search and go straight to deciding how to resolve each one. Your report will note that the list was used.', confirm: 'Show the list' });
  if (!yes) return;
  run.extra.listMode = true;
  for (const c of raw.clashes) if (!isFound(c.id)) { run.extra.found.push(c.id); viewer?.setMarker(c.id, c.at, 'open', levelsOf(c)); }
  save(); renderPanel();
}

function renderPanel() {
  const found = run.extra.found.map(clash);
  const open = found.filter((c) => !isResolved(c.id));
  const hintsLeft = raw.hints - run.extra.hintsUsed;
  const c = selected ? clash(selected) : null;

  const head = h('div', { class: 'stack' },
    h('div', { class: 'row row--between' },
      h('div', {}, h('div', { class: 'kicker' }, 'Clashes found'), h('div', { class: 'found-count', id: 'found-count' }, String(found.length))),
      viewer ? h('button', { class: 'btn btn--secondary btn--small', id: 'hint', type: 'button', disabled: hintsLeft <= 0 || found.length === raw.clashes.length, onClick: useHint }, `Show me where to look (${hintsLeft} left)`) : null),
    found.length === 0 ? h('div', { class: 'empty' }, h('strong', {}, 'Nothing reported yet'), h('p', {}, 'Turn the model and look where ducts, pipes and trays cross each other or meet the concrete frame. Click the spot where two things pass through each other.'),
      viewer ? h('button', { class: 'btn btn--quiet', id: 'list-mode', type: 'button', onClick: useListMode }, 'I cannot use the 3D view: show me the clashes as a list') : null) : null);

  let detail = null;
  if (c) {
    const names = c.elements.map((id) => byId.get(id).name);
    const done = isResolved(c.id);
    const entry = run.log.find((e) => e.type === 'decision' && e.id === c.id);
    const apply = h('button', { class: 'btn', id: 'apply', type: 'button', disabled: !pendingOption, onClick: () => resolve(c) }, 'Apply this decision');
    detail = h('section', { class: 'card card--accent stack', id: 'clash-detail', 'data-clash': c.id },
      h('div', { class: 'row' }, h('span', { class: 'pill' }, c.type), c.clashKind ? h('span', { class: 'muted' }, T(c.clashKind)) : null, h('span', { class: 'muted' }, levelsOf(c).map((l) => raw.levels.find((x) => x.id === l).label).join(' and '))),
      h('h3', {}, c.title),
      h('p', {}, T(c.description)),
      h('p', { class: 'muted' }, `Between: ${names[0]}  and  ${names[1]}`),
      done
        ? h('div', { class: 'stack' },
          h('div', { class: 'status status--good' }, icon('check', 16), 'Decision made'),
          h('p', {}, h('strong', { style: 'color:var(--text-main)' }, entry.optionLabel)),
          entry.text ? h('p', {}, T(entry.text)) : null,
          h('div', { class: 'effects' }, effectChips(scenario, entry.effects)),
          h('button', { class: 'btn btn--secondary btn--small', id: 'back', type: 'button', onClick: () => { selected = null; viewer?.highlight([]); viewer?.resetView(); renderPanel(); } }, 'Back to the whole model'))
        : h('div', {},
          h('h4', {}, 'How do you resolve it?'),
          h('fieldset', { class: 'options' }, h('legend', { class: 'visually-hidden' }, 'Options'),
            c.options.map((o) => h('label', { class: 'option', 'data-option': o.id },
              h('input', { type: 'radio', name: 'resolution', value: o.id, checked: pendingOption === o.id, onChange: () => { pendingOption = o.id; apply.disabled = false; } }),
              h('div', { class: 'option__label' }, o.label),
              o.detail ? h('div', { class: 'option__detail' }, o.detail) : null))),
          h('div', { style: 'margin-top:16px' }, apply)));
  }

  const list = found.length ? h('div', { class: 'stack' }, h('h4', {}, 'Your clash list'),
    found.map((x) => h('button', { class: `clash-item${isResolved(x.id) ? ' clash-item--resolved' : ''}`, type: 'button', 'data-clash-item': x.id, 'aria-current': String(selected === x.id), onClick: () => select(x.id) },
      h('span', { class: 'clash-item__dot' }),
      h('span', { class: 'clash-item__text' }, h('span', { class: 'clash-item__title' }, x.title), h('br'), h('span', { class: 'clash-item__state' }, isResolved(x.id) ? 'Decision made' : 'Needs a decision'))))) : null;

  const finishBtn = h('button', { class: 'btn', id: 'finish', type: 'button', onClick: finishReview }, 'Finish review and start construction', icon('arrow', 16));
  panelHost.replaceChildren(
    h('div', { class: 'panel__scroll' }, h('div', { class: 'stack-lg' }, head, detail, list)),
    h('div', { class: 'panel__foot' }, finishBtn,
      h('span', { class: 'muted', style: 'text-align:center' }, open.length ? `${open.length} found ${open.length === 1 ? 'clash still needs' : 'clashes still need'} a decision` : 'Finish when you think you have found them all.')));
}

function resolve(c) {
  if (!pendingOption) return;
  const option = c.options.find((o) => o.id === pendingOption);
  const before = { ...run.metrics };
  choose(scenario, run, c.id, option.id);
  for (const m of option.moves || []) viewer?.moveElement(m.element, m.by);
  viewer?.setMarker(c.id, c.at, 'resolved', levelsOf(c));
  pendingOption = null;
  save();
  renderMetrics(shell.metricsHost, scenario, run, before);
  renderPanel();
}

async function finishReview() {
  const open = run.extra.found.filter((id) => !isResolved(id));
  if (open.length) { toast('Decide what to do about every clash you have found first.'); select(open[0]); return; }
  const n = run.extra.found.length;
  const yes = await confirmDialog({
    title: 'Close the coordination review?',
    text: `You have found and resolved ${n} ${n === 1 ? 'clash' : 'clashes'}. Any clash still in the model will be discovered by the installers during construction.`,
    confirm: 'Start construction', cancel: 'Keep looking',
  });
  if (!yes) return;
  for (const c of raw.clashes) if (!isResolved(c.id)) choose(scenario, run, c.id, 'missed');
  closeRound(run, scenario.rounds[0]);
  runEvents(scenario, run, scenario.rounds[1]);
  closeRound(run, scenario.rounds[1]);
  run.roundIndex = 1; run.stage = 'site'; viewer = null; selected = null;
  save(); render(); scrollTop();
}

// ---------- Construction outcome ----------
function renderSite() {
  const before = run.history[run.history.length - 2].metrics;
  renderMetrics(shell.metricsHost, scenario, run, before);
  const events = run.log.filter((e) => e.type === 'event');
  const clean = raw.clashes.filter((c) => !events.some((e) => e.id === `site-${c.id}`));
  shell.main.className = 'page page--narrow'; shell.main.style.cssText = '';
  shell.main.replaceChildren(h('div', { class: 'stack-lg' },
    h('div', { class: 'stack' }, h('div', { class: 'kicker' }, 'Construction'), h('h2', {}, 'The building goes up'),
      h('p', { class: 'lead' }, events.length ? 'The installers work from the coordinated model. Here is what they ran into.' : 'The installers work from the coordinated model. Everything fits.')),
    events.map((e, i) => h('div', { class: `outcome outcome--${e.tone} reveal`, style: `animation-delay:${i * 90}ms`, 'data-event': e.id },
      h('div', { class: 'outcome__head' }, h('span', { class: `status status--${e.tone}` }, icon('alert', 16), e.tone === 'bad' ? 'Problem on site' : 'Side effect'), h('span', { class: 'outcome__title' }, e.title)),
      h('p', {}, T(e.text)),
      e.because.length ? h('div', { class: 'outcome__because' }, e.because.map((b) => h('div', {}, isMissed(run.choices[b.decisionId]) ? 'Because this clash was ' : 'Because you chose: ', h('strong', {}, isMissed(run.choices[b.decisionId]) ? 'not found during the review' : b.optionLabel), e.because.length > 1 ? ` (${b.decisionTitle})` : ''))) : null,
      h('div', { class: 'effects' }, effectChips(scenario, e.effects)))),
    clean.length ? h('div', { class: 'outcome outcome--good' },
      h('div', { class: 'outcome__head' }, h('span', { class: 'status status--good' }, icon('check', 16), 'Went well'), h('span', { class: 'outcome__title' }, `${clean.length} ${clean.length === 1 ? 'area' : 'areas'} installed without trouble`)),
      h('p', {}, clean.map((c) => c.siteTitle || c.title).join(' · '))) : null,
    h('section', { class: 'card card--tint stack' }, h('h4', {}, 'After construction'),
      h('p', { class: 'muted' }, scenario.metrics.map((m) => `${m.label}: ${formatValue(m, run.metrics[m.id])}`).join('   ·   '))),
    h('div', { class: 'actionbar' }, h('span', {}), h('button', { class: 'btn', id: 'next', type: 'button', onClick: () => { finish(run); save(); render(); scrollTop(); } }, 'See your coordination report', icon('arrow', 16)))));
}

// ---------- Extra report block: design-stage cost against site cost ----------
function comparison() {
  const cost = scenario.metrics.find((m) => m.id === 'cost'), time = scenario.metrics.find((m) => m.id === 'time');
  const rows = raw.clashes.map((c) => {
    const d = run.log.find((e) => e.type === 'decision' && e.id === c.id);
    const s = run.log.find((e) => e.type === 'event' && e.id === `site-${c.id}`);
    const missed = isMissed(d.optionId);
    return h('tr', {},
      h('td', {}, h('strong', {}, c.title), h('br'), h('span', { class: 'muted' }, [c.type, c.clashKind].filter(Boolean).join(' · '))),
      h('td', {}, h('span', { class: `status status--${missed ? 'bad' : 'good'}` }, icon(missed ? 'cross' : 'check', 14), missed ? 'Missed' : run.extra.listMode ? 'Listed for you' : run.extra.hinted.includes(c.id) ? 'Found with a hint' : 'Found')),
      h('td', {}, missed ? '' : d.optionLabel),
      h('td', { class: 'num' }, missed ? '' : `${formatValue(cost, d.effects.cost || 0)} · ${formatValue(time, d.effects.time || 0)}`),
      h('td', { class: 'num' }, s && (s.effects.cost || s.effects.time) ? `${formatValue(cost, s.effects.cost || 0)} · ${formatValue(time, s.effects.time || 0)}` : 'Nothing'));
  });
  return h('section', { class: 'stack' },
    h('h2', {}, 'Design stage against site'),
    h('p', {}, 'For each clash: what your decision cost while it was still a drawing, and what it went on to cost during construction.'),
    h('div', { class: 'card card--flat', style: 'overflow-x:auto' },
      h('table', { class: 'data' },
        h('thead', {}, h('tr', {}, h('th', {}, 'Clash'), h('th', {}, 'In the review'), h('th', {}, 'Your decision'), h('th', { class: 'num' }, 'Cost and delay in design'), h('th', { class: 'num' }, 'Cost and delay on site'))),
        h('tbody', {}, rows))));
}

start();
