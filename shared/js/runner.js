// Runs any round-based scenario: intro -> (decisions -> outcomes) per round -> report.
// Used by the sample scenario and by the construction project manager simulation.
import { newRun, choose, runEvents, closeRound, finish, visibleDecisions, optionLocked, test, formatValue } from './engine.js';
import { h, icon, mountShell, renderMetrics, effectChips, saveRun, loadRun, clearRun, loadScenario, showFatal, confirmDialog, scrollTop, toast, rich } from './ui.js';
import { renderReport } from './report.js';

// `stageArt(stageIndex)` is optional: a simulation can pass a function that returns a picture for the stage.
export async function startRunner({ scenarioUrl = './scenario.json', stageArt = null } = {}) {
  let scenario;
  try { scenario = await loadScenario(scenarioUrl); } catch (e) { showFatal(e); return; }

  let run = loadRun(scenario) || newRun(scenario);
  let pending = {}; // choices picked on screen but not yet confirmed
  const shell = mountShell(scenario, { onRestart: restart });
  const { main, metricsHost } = shell;
  const T = (text) => rich(text, scenario.glossary);

  async function restart() {
    if (run.stage !== 'intro' && run.stage !== 'report') {
      const yes = await confirmDialog({ title: 'Start again?', text: 'Your progress in this run will be cleared.', confirm: 'Start again' });
      if (!yes) return;
    }
    clearRun(scenario); run = newRun(scenario); pending = {}; render();
  }

  function save() { saveRun(scenario, run); }
  const round = () => scenario.rounds[run.roundIndex];

  function stepper() {
    return h('ol', { class: 'stepper', 'aria-label': 'Progress' }, scenario.rounds.map((r, i) =>
      h('li', { class: i < run.roundIndex ? 'is-done' : i === run.roundIndex ? 'is-current' : '', 'aria-current': i === run.roundIndex ? 'step' : null },
        h('span', {}, `${scenario.roundWord || 'Round'} ${i + 1}`), r.short || r.title)));
  }

  // ----- Intro -----
  function renderIntro() {
    metricsHost.hidden = true;
    const intro = scenario.intro || {};
    main.className = 'page page--narrow';
    main.replaceChildren(h('div', { class: 'stack-lg' },
      h('div', { class: 'stack' },
        h('div', { class: 'kicker' }, intro.kicker || 'Simulation'),
        h('h1', {}, scenario.title),
        h('p', { class: 'lead' }, intro.lead || '')),
      intro.role ? h('div', { class: 'card card--tint stack' }, h('h3', {}, intro.roleTitle || 'Your role'), h('p', {}, T(intro.role))) : null,
      intro.facts ? h('div', { class: 'grid-3' }, intro.facts.map((f) => h('div', { class: 'card card--flat' }, h('div', { class: 'kicker' }, f.label), h('div', { class: 'result-tile__value' }, f.value), f.note ? h('p', { class: 'muted' }, f.note) : null))) : null,
      intro.howItWorks ? h('div', { class: 'card stack' }, h('h3', {}, 'How it works'), h('ol', { style: 'margin:0;padding-left:20px;color:var(--text-secondary)' }, intro.howItWorks.map((t) => h('li', { style: 'margin-top:6px' }, t)))) : null,
      h('div', { class: 'row' },
        h('button', { class: 'btn', type: 'button', id: 'start', onClick: () => { run.stage = 'decide'; run.startedAt = Date.now(); enterRound(); } }, intro.startLabel || 'Start the project', icon('arrow', 16)),
        h('span', { class: 'muted' }, intro.duration || 'About 10 to 15 minutes'))));
  }

  // Skip straight to outcomes if a round has no decisions for this learner.
  function enterRound() {
    pending = {};
    run.stage = visibleDecisions(round(), run).length ? 'decide' : 'outcome';
    if (run.stage === 'outcome') resolveRound();
    save(); render(); scrollTop();
  }

  // ----- Decisions -----
  function renderDecide() {
    const r = round();
    const decisions = visibleDecisions(r, run);
    renderMetrics(metricsHost, scenario, run);
    const notes = (r.briefNotes || []).filter((n) => test(n.when, run));
    const confirmBtn = h('button', { class: 'btn', type: 'button', id: 'confirm', disabled: true, onClick: confirm }, 'Confirm decisions', icon('arrow', 16));
    const status = h('span', { class: 'muted', 'aria-live': 'polite' });

    function refresh() {
      const left = decisions.filter((d) => !pending[d.id]).length;
      confirmBtn.disabled = left > 0;
      status.textContent = left ? `${left} ${left === 1 ? 'decision' : 'decisions'} still to make` : 'All decisions made. You can still change them before you confirm.';
    }

    const cards = decisions.map((d, i) => h('section', { class: 'card decision', 'data-decision': d.id },
      h('div', { class: 'decision__head' }, d.category ? h('span', { class: 'pill' }, d.category) : null, h('span', { class: 'muted' }, `Decision ${i + 1} of ${decisions.length}`)),
      h('h3', {}, d.title),
      d.context ? h('p', { class: 'decision__context' }, T(d.context)) : null,
      h('fieldset', { class: 'options' }, h('legend', { class: 'visually-hidden' }, d.title),
        d.options.map((o) => {
          const locked = optionLocked(o, run);
          return h('label', { class: `option${locked ? ' option--locked' : ''}`, 'data-option': o.id },
            h('input', { type: 'radio', name: d.id, value: o.id, disabled: locked, checked: pending[d.id] === o.id, onChange: () => { pending[d.id] = o.id; refresh(); } }),
            h('div', { class: 'option__label' }, o.label),
            o.detail ? h('div', { class: 'option__detail' }, T(o.detail)) : null,
            locked ? h('div', { class: 'option__detail' }, icon('lock', 12), ' ', o.lockedReason || 'Not available because of an earlier choice.') : null,
            o.shows ? h('div', { class: 'option__effects' }, o.shows.map((t) => h('span', { class: 'chip' }, t))) : null);
        }))));

    main.className = 'page page--narrow';
    main.replaceChildren(h('div', { class: 'stack-lg' },
      stepper(),
      h('div', { class: stageArt ? 'stage-head' : '' },
      h('div', { class: 'stack' },
        h('div', { class: 'kicker' }, r.period || `${scenario.roundWord || 'Round'} ${run.roundIndex + 1} of ${scenario.rounds.length}`),
        h('h2', {}, r.title),
        h('p', { class: 'lead' }, T(r.brief || '')),
        notes.map((n) => h('div', { class: 'insight insight--warn' }, icon('info', 22), h('div', {}, h('strong', {}, n.title || 'Carried over from earlier'), h('p', {}, T(n.text)))))),
        stageArt ? h('div', { class: 'card card--flat stage-art' }, stageArt(run.roundIndex)) : null),
      ...cards,
      h('div', { class: 'actionbar' }, status, confirmBtn)));
    refresh();
  }

  function confirm() {
    const decisions = visibleDecisions(round(), run);
    if (decisions.some((d) => !pending[d.id])) { toast('Make every decision first.'); return; }
    for (const d of decisions) choose(scenario, run, d.id, pending[d.id]);
    resolveRound();
    run.stage = 'outcome';
    save(); render(); scrollTop();
  }

  function resolveRound() {
    runEvents(scenario, run, round());
    closeRound(run, round());
  }

  // ----- Outcomes -----
  function renderOutcome() {
    const r = round();
    const before = run.history[run.history.length - 2]?.metrics;
    renderMetrics(metricsHost, scenario, run, before);
    const entries = run.log.filter((e) => e.roundId === r.id);
    const decisions = entries.filter((e) => e.type === 'decision');
    const events = entries.filter((e) => e.type === 'event');
    const last = run.roundIndex === scenario.rounds.length - 1;
    const net = {};
    for (const m of scenario.metrics) { const d = Math.round((run.metrics[m.id] - before[m.id]) * 100) / 100; if (d) net[m.id] = d; }

    main.className = 'page page--narrow';
    main.replaceChildren(h('div', { class: 'stack-lg' },
      stepper(),
      h('div', { class: 'stack' }, h('div', { class: 'kicker' }, `What happened: ${r.title}`), h('h2', {}, r.outcomeTitle || 'Here is how it played out')),
      decisions.length ? h('section', { class: 'stack' }, h('h3', {}, 'Your decisions'),
        decisions.map((d, i) => h('div', { class: 'outcome reveal', style: `animation-delay:${i * 80}ms` },
          h('div', { class: 'outcome__head' }, d.category ? h('span', { class: 'pill' }, d.category) : null, h('span', { class: 'outcome__title' }, d.optionLabel)),
          d.text ? h('p', {}, T(d.text)) : null,
          h('div', { class: 'effects' }, Object.keys(d.effects).length ? effectChips(scenario, d.effects) : h('span', { class: 'chip' }, 'No immediate change'))))) : null,
      events.length ? h('section', { class: 'stack' }, h('h3', {}, 'Events on the project'),
        events.map((e, i) => h('div', { class: `outcome outcome--${e.tone} reveal`, 'data-event': e.id, style: `animation-delay:${(decisions.length + i) * 80}ms` },
          h('div', { class: 'outcome__head' }, h('span', { class: `status status--${e.tone}` }, icon(e.tone === 'good' ? 'check' : e.tone === 'bad' || e.tone === 'warn' ? 'alert' : 'info', 16), e.tone === 'good' ? 'Went well' : e.tone === 'bad' ? 'Problem' : e.tone === 'warn' ? 'Watch out' : 'News'), h('span', { class: 'outcome__title' }, e.title)),
          h('p', {}, T(e.text)),
          e.because.length ? h('div', { class: 'outcome__because' }, e.because.map((c, j) => h('div', {}, j === 0 ? 'Because earlier you chose: ' : 'and: ', h('strong', {}, c.optionLabel), ` (${c.roundTitle})`))) : null,
          h('div', { class: 'effects' }, effectChips(scenario, e.effects))))) : null,
      h('section', { class: 'card card--tint stack' }, h('h4', {}, `Net change in this ${(scenario.roundWord || 'round').toLowerCase()}`),
        h('div', { class: 'effects' }, Object.keys(net).length ? effectChips(scenario, net) : h('span', { class: 'chip' }, 'No change to your numbers')),
        h('p', { class: 'muted' }, scenario.metrics.filter((m) => !m.hidden).map((m) => `${m.label}: ${formatValue(m, run.metrics[m.id])}`).join('   ·   '))),
      h('div', { class: 'actionbar' }, h('span', {}),
        h('button', { class: 'btn', type: 'button', id: 'next', onClick: next }, last ? 'See your project report' : `Continue to ${scenario.rounds[run.roundIndex + 1].title}`, icon('arrow', 16)))));
  }

  function next() {
    if (run.roundIndex === scenario.rounds.length - 1) { finish(run); save(); render(); scrollTop(); return; }
    run.roundIndex += 1;
    enterRound();
  }

  function render() {
    if (run.stage === 'intro') renderIntro();
    else if (run.stage === 'decide') renderDecide();
    else if (run.stage === 'outcome') renderOutcome();
    else { metricsHost.hidden = true; renderReport(main, scenario, run, { onRestart: restart }); }
  }

  render();
  return { scenario, getRun: () => run };
}
