// The simulation engine: pure logic, no screen code.
// It works in the browser and in Node, so the tests can play every scenario automatically.
//
// A scenario is plain data (see docs/editing-content.md). The engine keeps a "run": the
// learner's current numbers (metrics), the switches their choices turned on (flags),
// what they chose, and a log of everything that happened and why.

// ---------- Conditions ----------
// A condition is a small piece of data that is true or false for the current run:
//   "steel.cheap"                         a flag is on
//   { "flag": "steel.cheap" }             same thing, written out
//   { "not": <condition> }
//   { "all": [<condition>, ...] }         every one is true
//   { "any": [<condition>, ...] }         at least one is true
//   { "chose": "decisionId:optionId" }    the learner picked this option
//   { "metric": "time", "gt": 48 }        compare a number (gt, gte, lt, lte)
export function test(cond, run) {
  if (cond === undefined || cond === null || cond === true) return true;
  if (cond === false) return false;
  if (typeof cond === 'string') return Boolean(run.flags[cond]);
  if ('flag' in cond) return Boolean(run.flags[cond.flag]);
  if ('not' in cond) return !test(cond.not, run);
  if ('all' in cond) return cond.all.every((c) => test(c, run));
  if ('any' in cond) return cond.any.some((c) => test(c, run));
  if ('chose' in cond) {
    const [decisionId, optionId] = cond.chose.split(':');
    return run.choices[decisionId] === optionId;
  }
  if ('metric' in cond) {
    const v = run.metrics[cond.metric];
    if ('gt' in cond && !(v > cond.gt)) return false;
    if ('gte' in cond && !(v >= cond.gte)) return false;
    if ('lt' in cond && !(v < cond.lt)) return false;
    if ('lte' in cond && !(v <= cond.lte)) return false;
    return true;
  }
  throw new Error('Unknown condition: ' + JSON.stringify(cond));
}

// ---------- Run ----------
export function newRun(scenario) {
  const metrics = {};
  for (const m of scenario.metrics) metrics[m.id] = m.start;
  return {
    scenarioId: scenario.id,
    scenarioVersion: scenario.version,
    metrics,
    flags: {},
    choices: {},
    log: [],
    history: [{ label: 'Start', metrics: { ...metrics } }],
    roundIndex: 0,
    stage: 'intro', // intro -> decide -> outcome -> (next round) ... -> report
    startedAt: Date.now(),
    finishedAt: null,
  };
}

function round2(n) { return Math.round(n * 100) / 100; }

// Adds the effects to the metrics. Returns what actually changed (after min and max limits).
export function applyEffects(scenario, run, effects = {}) {
  const applied = {};
  for (const [id, delta] of Object.entries(effects)) {
    const m = scenario.metrics.find((x) => x.id === id);
    if (!m) throw new Error(`Effect on unknown metric "${id}"`);
    const before = run.metrics[id];
    let after = before + delta;
    if (typeof m.min === 'number') after = Math.max(m.min, after);
    if (typeof m.max === 'number') after = Math.min(m.max, after);
    run.metrics[id] = round2(after);
    if (run.metrics[id] !== before) applied[id] = round2(run.metrics[id] - before);
  }
  return applied;
}

export function setFlags(run, flags = []) { for (const f of flags) run.flags[f] = true; }

export function findDecision(scenario, decisionId) {
  for (const round of scenario.rounds) {
    for (const d of round.decisions || []) if (d.id === decisionId) return { round, decision: d };
  }
  return null;
}

export function visibleDecisions(round, run) {
  return (round.decisions || []).filter((d) => test(d.showWhen, run));
}

export function optionLocked(option, run) {
  return option.availableWhen !== undefined && !test(option.availableWhen, run);
}

// Records one choice and applies its immediate effects.
export function choose(scenario, run, decisionId, optionId) {
  const found = findDecision(scenario, decisionId);
  if (!found) throw new Error(`Unknown decision "${decisionId}"`);
  const { round, decision } = found;
  const option = decision.options.find((o) => o.id === optionId);
  if (!option) throw new Error(`Unknown option "${optionId}" in decision "${decisionId}"`);
  if (optionLocked(option, run)) throw new Error(`Option "${optionId}" is not available`);
  if (run.choices[decisionId]) throw new Error(`Decision "${decisionId}" was already made`);
  run.choices[decisionId] = optionId;
  setFlags(run, option.setFlags);
  const effects = applyEffects(scenario, run, option.effects);
  const entry = {
    type: 'decision', roundId: round.id, roundTitle: round.title, id: decision.id,
    category: decision.category || null, title: decision.title, optionId, optionLabel: option.label, lead: option.lead || null,
    text: option.result || '', feedback: option.feedback || '', effects,
  };
  run.log.push(entry);
  return entry;
}

// Turns a "because" list (decision ids) into readable causes for the learner.
export function explainCauses(scenario, run, because = []) {
  const causes = [];
  for (const decisionId of because) {
    const found = findDecision(scenario, decisionId);
    const optionId = run.choices[decisionId];
    if (!found || !optionId) continue;
    const option = found.decision.options.find((o) => o.id === optionId);
    causes.push({ decisionId, decisionTitle: found.decision.title, roundTitle: found.round.title, optionLabel: option.label });
  }
  return causes;
}

// Runs the events of a round. Each event picks the first variant whose "when" is true,
// so what happens depends on the learner's earlier choices.
export function runEvents(scenario, run, round) {
  const entries = [];
  for (const event of round.events || []) {
    if (!test(event.when, run)) continue;
    const variant = (event.variants || []).find((v) => test(v.when, run));
    if (!variant) continue;
    setFlags(run, variant.setFlags);
    const effects = applyEffects(scenario, run, variant.effects);
    const entry = {
      type: 'event', roundId: round.id, roundTitle: round.title, id: event.id, variantId: variant.id || null,
      title: event.title, text: variant.text, tone: variant.tone || 'neutral', effects,
      because: explainCauses(scenario, run, variant.because),
    };
    run.log.push(entry);
    entries.push(entry);
  }
  return entries;
}

export function closeRound(run, round) {
  run.history.push({ label: round.short || round.title, metrics: { ...run.metrics } });
}

export function finish(run) {
  run.stage = 'report';
  if (!run.finishedAt) run.finishedAt = Date.now();
}

// ---------- Scoring ----------
// Each metric has "scoring": { "full": x, "zero": y }. A value at "full" (or better) scores 100,
// a value at "zero" (or worse) scores 0, and it is a straight line in between.
export function metricScore(metric, value) {
  const { full, zero } = metric.scoring;
  if (full === zero) return 100;
  const t = (value - zero) / (full - zero);
  return Math.round(Math.max(0, Math.min(1, t)) * 100);
}

export function isBetter(metric, a, b) {
  return metric.betterWhen === 'higher' ? a > b : a < b;
}

export function score(scenario, run) {
  const perMetric = {};
  let total = 0, weights = 0;
  for (const m of scenario.metrics) {
    if (!m.scoring) continue;
    const s = metricScore(m, run.metrics[m.id]);
    const w = m.weight ?? 1;
    perMetric[m.id] = s;
    total += s * w;
    weights += w;
  }
  const overall = weights ? Math.round(total / weights) : 0;
  const bands = [...(scenario.report?.bands || [])].sort((a, b) => b.min - a.min);
  const band = bands.find((b) => overall >= b.min) || null;
  return { overall, perMetric, band };
}

export function insights(scenario, run) {
  return (scenario.report?.insights || []).filter((i) => test(i.when, run));
}

// A compact result, for saving or for sending to a learning platform later.
export function result(scenario, run) {
  const s = score(scenario, run);
  return {
    type: 'novatr-sim-result',
    scenarioId: scenario.id,
    scenarioVersion: scenario.version,
    reviewStatus: scenario.reviewStatus || 'needs SME review',
    finishedAt: run.finishedAt ? new Date(run.finishedAt).toISOString() : null,
    durationSeconds: run.finishedAt ? Math.round((run.finishedAt - run.startedAt) / 1000) : null,
    overallScore: s.overall,
    band: s.band ? s.band.label : null,
    metricScores: s.perMetric,
    metrics: { ...run.metrics },
    choices: { ...run.choices },
    extra: run.extra || null,
  };
}

// ---------- Formatting ----------
export function formatValue(metric, value) {
  const d = metric.decimals ?? 0;
  const n = Number(value).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });
  return `${metric.prefix || ''}${n}${unit(metric, value)}`;
}

// " weeks" becomes " week" for exactly one, when the metric gives a "suffixOne".
function unit(metric, value) {
  return Math.abs(value) === 1 && metric.suffixOne !== undefined ? metric.suffixOne : metric.suffix || '';
}

export function formatDelta(metric, delta) {
  const d = metric.decimals ?? 0;
  const n = Math.abs(delta).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });
  const sign = delta > 0 ? '+' : delta < 0 ? '−' : '';
  const suffix = metric.deltaSuffix !== undefined ? (Math.abs(delta) === 1 && metric.deltaSuffixOne !== undefined ? metric.deltaSuffixOne : metric.deltaSuffix) : unit(metric, delta);
  return `${sign}${metric.prefix || ''}${n}${suffix}`;
}

// Is this change good, bad or neutral for the learner?
export function deltaTone(metric, delta) {
  if (!delta) return 'flat';
  const up = delta > 0;
  return (metric.betterWhen === 'higher') === up ? 'good' : 'bad';
}
