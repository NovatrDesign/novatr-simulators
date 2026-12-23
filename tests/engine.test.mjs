// Tests for the shared engine and for every scenario. Run with: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import * as engine from '../shared/js/engine.js';
import { listScenarioFiles, loadForEngine, validateScenario } from '../tools/validate.mjs';

const mini = {
  id: 'mini', version: '1', title: 'Mini', reviewStatus: 'needs SME review',
  metrics: [
    { id: 'cost', label: 'Cost', start: 100, plan: 100, betterWhen: 'lower', min: 0, scoring: { full: 100, zero: 200 } },
    { id: 'quality', label: 'Quality', start: 50, betterWhen: 'higher', min: 0, max: 100, scoring: { full: 100, zero: 0 } },
  ],
  rounds: [{
    id: 'r1', title: 'One',
    decisions: [{ id: 'd1', title: 'Pick', options: [
      { id: 'a', label: 'A', effects: { cost: 10 }, setFlags: ['safe'] },
      { id: 'b', label: 'B', effects: { quality: 80 } },
      { id: 'c', label: 'C', availableWhen: 'never-set' },
    ] }],
    events: [{ id: 'e1', title: 'Event', variants: [
      { when: 'safe', text: 'fine', tone: 'good', because: ['d1'] },
      { text: 'bad', tone: 'bad', effects: { cost: 50 }, because: ['d1'] },
    ] }],
  }],
  report: { bands: [{ min: 50, label: 'Good', text: '' }, { min: 0, label: 'Poor', text: '' }], insights: [{ when: 'safe', title: 'Safe', text: '' }] },
};

test('conditions', () => {
  const run = { flags: { a: true }, choices: { d: 'x' }, metrics: { time: 50 } };
  assert.equal(engine.test('a', run), true);
  assert.equal(engine.test({ not: 'a' }, run), false);
  assert.equal(engine.test({ all: ['a', { chose: 'd:x' }] }, run), true);
  assert.equal(engine.test({ any: ['b', { metric: 'time', gt: 48 }] }, run), true);
  assert.equal(engine.test({ metric: 'time', lte: 48 }, run), false);
  assert.equal(engine.test(undefined, run), true);
  assert.throws(() => engine.test({ nonsense: 1 }, run));
});

test('choices apply effects, flags and limits', () => {
  const run = engine.newRun(mini);
  const entry = engine.choose(mini, run, 'd1', 'b');
  assert.equal(run.metrics.quality, 100, 'quality stops at its maximum');
  assert.deepEqual(entry.effects, { quality: 50 }, 'the log shows what really changed');
  assert.throws(() => engine.choose(mini, run, 'd1', 'a'), 'a decision cannot be made twice');
});

test('locked options cannot be chosen', () => {
  const run = engine.newRun(mini);
  assert.throws(() => engine.choose(mini, run, 'd1', 'c'));
});

test('events depend on earlier choices and explain why', () => {
  const safe = engine.newRun(mini); engine.choose(mini, safe, 'd1', 'a');
  const [e1] = engine.runEvents(mini, safe, mini.rounds[0]);
  assert.equal(e1.tone, 'good'); assert.equal(e1.because[0].optionLabel, 'A');
  const risky = engine.newRun(mini); engine.choose(mini, risky, 'd1', 'b');
  const [e2] = engine.runEvents(mini, risky, mini.rounds[0]);
  assert.equal(e2.tone, 'bad'); assert.equal(risky.metrics.cost, 150);
});

test('scoring', () => {
  const run = engine.newRun(mini);
  run.metrics.cost = 150; run.metrics.quality = 100;
  const s = engine.score(mini, run);
  assert.equal(s.perMetric.cost, 50); assert.equal(s.perMetric.quality, 100);
  assert.equal(s.overall, 75); assert.equal(s.band.label, 'Good');
});

// Plays a whole scenario, choosing with `pick`, and checks nothing breaks on the way.
function play(scenario, pick) {
  const run = engine.newRun(scenario);
  for (const round of scenario.rounds) {
    for (const d of engine.visibleDecisions(round, run)) {
      const open = d.options.filter((o) => !engine.optionLocked(o, run));
      assert.ok(open.length > 0, `decision ${d.id} has no available option`);
      engine.choose(scenario, run, d.id, pick(open, d).id);
    }
    engine.runEvents(scenario, run, round);
    engine.closeRound(run, round);
  }
  engine.finish(run);
  return run;
}

// A repeatable random number generator, so a failing test can be reproduced.
function seeded(seed) { let s = seed; return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }

for (const { name, file } of await listScenarioFiles()) {
  const scenario = await loadForEngine(file);

  test(`${name}: content file has no problems`, () => {
    const { errors } = validateScenario(scenario, name);
    assert.deepEqual(errors, []);
  });

  test(`${name}: 3,000 random playthroughs all finish with sensible numbers`, () => {
    const rnd = seeded(42);
    let lo = 100, hi = 0;
    const bandsSeen = new Set();
    for (let i = 0; i < 3000; i++) {
      const run = play(scenario, (open) => open[Math.floor(rnd() * open.length)]);
      const s = engine.score(scenario, run);
      for (const m of scenario.metrics) assert.ok(Number.isFinite(run.metrics[m.id]), `${m.id} is a number`);
      assert.ok(s.overall >= 0 && s.overall <= 100);
      assert.ok(s.band, 'every score falls in a band');
      assert.equal(engine.result(scenario, run).scenarioId, scenario.id);
      lo = Math.min(lo, s.overall); hi = Math.max(hi, s.overall); bandsSeen.add(s.band.label);
    }
    // Choices must matter: careful and careless play should end far apart.
    assert.ok(hi - lo >= 40, `scores only range from ${lo} to ${hi}`);
    assert.ok(hi >= 80, `the best run scored only ${hi}`);
    assert.equal(bandsSeen.size, scenario.report.bands.length, `only these bands can be reached: ${[...bandsSeen].join(', ')}`);
  });

  test(`${name}: every option and every event variant can be reached`, () => {
    const rnd = seeded(7);
    const seenOptions = new Set(), seenVariants = new Set();
    for (let i = 0; i < 3000; i++) {
      const run = play(scenario, (open) => open[Math.floor(rnd() * open.length)]);
      for (const e of run.log) {
        if (e.type === 'decision') seenOptions.add(`${e.id}:${e.optionId}`);
        else seenVariants.add(`${e.id}:${e.variantId ?? e.text}`);
      }
    }
    for (const r of scenario.rounds) {
      for (const d of r.decisions || []) for (const o of d.options) assert.ok(seenOptions.has(`${d.id}:${o.id}`), `option ${d.id}:${o.id} is never reachable`);
      for (const e of r.events || []) for (const v of e.variants) assert.ok(seenVariants.has(`${e.id}:${v.id ?? v.text}`), `event ${e.id} variant "${v.id}" never happens`);
    }
  });
}
