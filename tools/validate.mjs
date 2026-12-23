// Checks every scenario data file for mistakes. Run with: npm run check
// It changes nothing. It reads each sims/<name>/scenario.json and reports problems in plain words.
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));

// Collects every flag name used inside a condition.
function flagsIn(cond, out = new Set()) {
  if (cond === null || cond === undefined || typeof cond === 'boolean') return out;
  if (typeof cond === 'string') out.add(cond);
  else if ('flag' in cond) out.add(cond.flag);
  else if ('not' in cond) flagsIn(cond.not, out);
  else if ('all' in cond) cond.all.forEach((c) => flagsIn(c, out));
  else if ('any' in cond) cond.any.forEach((c) => flagsIn(c, out));
  return out;
}

function checkCondition(cond, where, ctx, errors) {
  if (cond === null || cond === undefined || typeof cond === 'boolean' || typeof cond === 'string') return;
  if (typeof cond !== 'object') { errors.push(`${where}: a condition must be text or an object`); return; }
  const keys = ['flag', 'not', 'all', 'any', 'chose', 'metric'].filter((k) => k in cond);
  if (keys.length !== 1) { errors.push(`${where}: a condition needs exactly one of flag, not, all, any, chose, metric`); return; }
  if ('not' in cond) checkCondition(cond.not, where, ctx, errors);
  if ('all' in cond) cond.all.forEach((c) => checkCondition(c, where, ctx, errors));
  if ('any' in cond) cond.any.forEach((c) => checkCondition(c, where, ctx, errors));
  if ('chose' in cond) {
    const [d, o] = String(cond.chose).split(':');
    if (!ctx.decisions.has(d)) errors.push(`${where}: "chose" names an unknown decision "${d}"`);
    else if (!ctx.decisions.get(d).options.some((x) => x.id === o)) errors.push(`${where}: "chose" names an unknown option "${o}" of "${d}"`);
  }
  if ('metric' in cond) {
    if (!ctx.metricIds.has(cond.metric)) errors.push(`${where}: unknown metric "${cond.metric}"`);
    if (!['gt', 'gte', 'lt', 'lte'].some((k) => typeof cond[k] === 'number')) errors.push(`${where}: a metric condition needs gt, gte, lt or lte with a number`);
  }
}

function checkEffects(effects, where, ctx, errors) {
  if (effects === undefined) return;
  for (const [id, v] of Object.entries(effects)) {
    if (!ctx.metricIds.has(id)) errors.push(`${where}: effect on unknown metric "${id}"`);
    if (typeof v !== 'number' || Number.isNaN(v)) errors.push(`${where}: effect on "${id}" must be a number`);
  }
}

export function validateScenario(sc, name = sc.id) {
  const errors = [], warnings = [];
  const need = (obj, key, where) => { if (obj[key] === undefined || obj[key] === '') errors.push(`${where}: "${key}" is missing`); };
  ['id', 'version', 'title', 'reviewStatus', 'metrics', 'rounds', 'report'].forEach((k) => need(sc, k, name));
  if (errors.length) return { errors, warnings };

  const ctx = { metricIds: new Set(), decisions: new Map() };
  for (const m of sc.metrics) {
    const w = `${name} › metric "${m.id}"`;
    ['id', 'label', 'start', 'betterWhen'].forEach((k) => need(m, k, w));
    if (ctx.metricIds.has(m.id)) errors.push(`${w}: this id is used twice`);
    ctx.metricIds.add(m.id);
    if (!['higher', 'lower'].includes(m.betterWhen)) errors.push(`${w}: "betterWhen" must be "higher" or "lower"`);
    if (m.scoring) {
      if (typeof m.scoring.full !== 'number' || typeof m.scoring.zero !== 'number') errors.push(`${w}: scoring needs "full" and "zero" numbers`);
      else if (m.betterWhen === 'lower' && m.scoring.full > m.scoring.zero) errors.push(`${w}: lower is better, so "full" should be smaller than "zero"`);
      else if (m.betterWhen === 'higher' && m.scoring.full < m.scoring.zero) errors.push(`${w}: higher is better, so "full" should be larger than "zero"`);
    }
  }

  const ids = new Set();
  const unique = (id, where) => { if (ids.has(id)) errors.push(`${where}: the id "${id}" is used more than once`); ids.add(id); };
  for (const r of sc.rounds) for (const d of r.decisions || []) ctx.decisions.set(d.id, d);

  const set = new Set(), used = new Set();
  for (const r of sc.rounds) {
    const rw = `${name} › round "${r.id}"`;
    ['id', 'title'].forEach((k) => need(r, k, rw));
    unique(`round:${r.id}`, rw);
    for (const n of r.briefNotes || []) { checkCondition(n.when, `${rw} › note`, ctx, errors); flagsIn(n.when, used); need(n, 'text', `${rw} › note`); }
    for (const d of r.decisions || []) {
      const dw = `${rw} › decision "${d.id}"`;
      ['id', 'title', 'options'].forEach((k) => need(d, k, dw));
      unique(`decision:${d.id}`, dw);
      checkCondition(d.showWhen, dw, ctx, errors); flagsIn(d.showWhen, used);
      if (!Array.isArray(d.options) || d.options.length < 2) { errors.push(`${dw}: needs at least two options`); continue; }
      if (!d.options.some((o) => o.availableWhen === undefined)) errors.push(`${dw}: at least one option must always be available`);
      const optionIds = new Set();
      for (const o of d.options) {
        const ow = `${dw} › option "${o.id}"`;
        ['id', 'label'].forEach((k) => need(o, k, ow));
        if (optionIds.has(o.id)) errors.push(`${ow}: this id is used twice in the decision`);
        optionIds.add(o.id);
        checkEffects(o.effects, ow, ctx, errors);
        checkCondition(o.availableWhen, ow, ctx, errors); flagsIn(o.availableWhen, used);
        (o.setFlags || []).forEach((f) => set.add(f));
        if (!o.feedback) warnings.push(`${ow}: no feedback text for the report`);
      }
    }
    for (const e of r.events || []) {
      const ew = `${rw} › event "${e.id}"`;
      ['id', 'title', 'variants'].forEach((k) => need(e, k, ew));
      unique(`event:${e.id}`, ew);
      checkCondition(e.when, ew, ctx, errors); flagsIn(e.when, used);
      if (!Array.isArray(e.variants) || !e.variants.length) { errors.push(`${ew}: needs at least one variant`); continue; }
      e.variants.forEach((v, i) => {
        const vw = `${ew} › variant ${i + 1}`;
        need(v, 'text', vw);
        checkEffects(v.effects, vw, ctx, errors);
        checkCondition(v.when, vw, ctx, errors); flagsIn(v.when, used);
        (v.setFlags || []).forEach((f) => set.add(f));
        if (v.tone && !['good', 'bad', 'warn', 'neutral'].includes(v.tone)) errors.push(`${vw}: tone must be good, bad, warn or neutral`);
        for (const b of v.because || []) if (!ctx.decisions.has(b)) errors.push(`${vw}: "because" names an unknown decision "${b}"`);
        if (v.when === undefined && i < e.variants.length - 1) errors.push(`${vw}: a variant with no "when" always wins, so it must be last`);
      });
      if (e.variants[e.variants.length - 1].when !== undefined && e.when === undefined) warnings.push(`${ew}: the last variant has a "when", so sometimes nothing will happen`);
    }
  }

  const bands = sc.report.bands || [];
  if (!bands.length) errors.push(`${name} › report: needs at least one band`);
  if (bands.length && !bands.some((b) => b.min === 0)) errors.push(`${name} › report: one band must have "min": 0`);
  for (const i of sc.report.insights || []) { checkCondition(i.when, `${name} › report insight "${i.title}"`, ctx, errors); flagsIn(i.when, used); }

  for (const f of sc.extraFlags || []) set.add(f);
  for (const f of used) if (!set.has(f)) errors.push(`${name}: the flag "${f}" is checked somewhere but nothing ever sets it (spelling?)`);
  for (const f of set) if (!used.has(f)) warnings.push(`${name}: the flag "${f}" is set but never used`);
  return { errors, warnings };
}

export async function listScenarioFiles() {
  const dir = join(root, 'sims');
  const out = [];
  for (const name of await readdir(dir)) {
    const file = join(dir, name, 'scenario.json');
    if (existsSync(file)) out.push({ name, file });
  }
  return out;
}

export async function loadForEngine(file) {
  const raw = JSON.parse(await readFile(file, 'utf8'));
  if (raw.kind === 'clash-coordination') {
    const { toEngineScenario } = await import('../sims/bim-coordination/model.js');
    return toEngineScenario(raw);
  }
  return raw;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let failed = false;
  for (const { name, file } of await listScenarioFiles()) {
    let sc, extra = { errors: [], warnings: [] };
    try {
      const raw = JSON.parse(await readFile(file, 'utf8'));
      if (raw.kind === 'clash-coordination') {
        const mod = await import('../sims/bim-coordination/model.js');
        extra = mod.validateBuilding(raw);
        sc = mod.toEngineScenario(raw);
      } else sc = raw;
    } catch (e) {
      console.log(`\n✗ ${name}: the file is not valid JSON.\n    ${e.message}`);
      failed = true; continue;
    }
    const { errors, warnings } = validateScenario(sc, name);
    errors.push(...extra.errors); warnings.push(...extra.warnings);
    console.log(`\n${errors.length ? '✗' : '✓'} ${name}: ${errors.length} problems, ${warnings.length} notes`);
    errors.forEach((e) => console.log(`    PROBLEM  ${e}`));
    warnings.forEach((w) => console.log(`    note     ${w}`));
    if (errors.length) failed = true;
  }
  console.log(failed ? '\nSome content files have problems. Fix them and run "npm run check" again.' : '\nAll content files are fine.');
  process.exit(failed ? 1 : 0);
}
