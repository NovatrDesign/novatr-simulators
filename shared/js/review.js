// Builds the subject-expert review pack from a scenario: every number, rule and consequence
// as a numbered line a reviewer can tick or correct. Pure logic, used by review.html and
// by tools/review-pack.mjs, so the pack always matches what learners would see.
import { formatValue, formatDelta } from './engine.js';

// Where does each flag come from? (So conditions can be written in plain words.)
function flagSources(scenario) {
  const map = {};
  const add = (flag, text) => { (map[flag] ||= []).push(text); };
  for (const r of scenario.rounds) {
    for (const d of r.decisions || []) for (const o of d.options) for (const f of o.setFlags || []) add(f, `chose "${o.label}"`);
    for (const e of r.events || []) for (const v of e.variants) for (const f of v.setFlags || []) add(f, `the event "${e.title}" went this way: ${v.text.slice(0, 70)}…`);
  }
  return map;
}

export function describeCondition(cond, scenario, sources = flagSources(scenario)) {
  if (cond === undefined || cond === null || cond === true) return 'always';
  const flag = (f) => (sources[f] ? sources[f].map((s) => `the learner ${s}`).join(' or ') : `"${f}" is set`);
  if (typeof cond === 'string') return flag(cond);
  if ('flag' in cond) return flag(cond.flag);
  if ('not' in cond) return `NOT (${describeCondition(cond.not, scenario, sources)})`;
  if ('all' in cond) return cond.all.map((c) => `(${describeCondition(c, scenario, sources)})`).join(' AND ');
  if ('any' in cond) return cond.any.map((c) => `(${describeCondition(c, scenario, sources)})`).join(' OR ');
  if ('chose' in cond) {
    const [d, o] = cond.chose.split(':');
    for (const r of scenario.rounds) for (const dec of r.decisions || []) if (dec.id === d) return `the learner chose "${dec.options.find((x) => x.id === o)?.label}"`;
    return cond.chose;
  }
  if ('metric' in cond) {
    const m = scenario.metrics.find((x) => x.id === cond.metric);
    const ops = { gt: 'is more than', gte: 'is at least', lt: 'is less than', lte: 'is at most' };
    return Object.keys(ops).filter((k) => k in cond).map((k) => `${m.label} ${ops[k]} ${formatValue(m, cond[k])}`).join(' and ');
  }
  return JSON.stringify(cond);
}

export function effectsText(scenario, effects = {}) {
  const parts = scenario.metrics.filter((m) => effects[m.id] && m.id !== 'resolved').map((m) => `${m.short || m.label} ${formatDelta(m, effects[m.id])}`);
  return parts.length ? parts.join(', ') : 'none';
}

// Returns { title, status, notes[], sections: [{ title, intro, columns[], rows: [{ ref, cells[] }] }] }
export function buildReview(scenario, raw = scenario) {
  const P = (raw.reviewPrefix || scenario.id.split('-').map((w) => w[0]).join('')).toUpperCase();
  const sources = flagSources(scenario);
  const sections = [];
  const ask = 'SME verdict';

  sections.push({
    title: 'Setting and assumptions',
    intro: 'The made-up project the learner works on. Check that it is believable and suitable for the programme.',
    columns: ['Ref', 'Item', 'What the simulation says', ask],
    rows: [
      ['Purpose', raw.purpose], ['Programme it supports', raw.assumedProgramme], ...(raw.courseLinks || []).map((l) => [`Course link: ${l.ref}`, `${l.concept}. Where it appears: ${l.where}`]), ['Lead text', scenario.intro?.lead], ['Learner role', scenario.intro?.role],
      ...(scenario.intro?.facts || []).map((f) => [`Fact: ${f.label}`, `${f.value}${f.note ? ` (${f.note})` : ''}`]),
    ].filter((r) => r[1]).map((r, i) => ({ ref: `${P}-A${i + 1}`, cells: r })),
  });

  sections.push({
    title: 'Measures and scoring',
    intro: 'How the learner is scored. A value at "full marks" or better scores 100 for that measure; at "zero marks" or worse it scores 0; in between is a straight line. The overall score is the weighted average.',
    columns: ['Ref', 'Measure', 'Starts at', 'Plan', 'Full marks at', 'Zero marks at', 'Weight', ask],
    rows: scenario.metrics.map((m, i) => ({ ref: `${P}-M${i + 1}`, cells: [m.label, formatValue(m, m.start), typeof m.plan === 'number' ? formatValue(m, m.plan) : 'none', m.scoring ? formatValue(m, m.scoring.full) : 'not scored', m.scoring ? formatValue(m, m.scoring.zero) : 'not scored', String(m.weight ?? 1)] })),
  });

  sections.push({
    title: 'Score bands',
    intro: 'The headline the learner sees for their overall score.',
    columns: ['Ref', 'Overall score from', 'Headline', 'Text', ask],
    rows: [...scenario.report.bands].sort((a, b) => b.min - a.min).map((b, i) => ({ ref: `${P}-B${i + 1}`, cells: [String(b.min), b.label, b.text] })),
  });

  let dn = 0, en = 0;
  for (const r of scenario.rounds) {
    const drows = [];
    for (const d of r.decisions || []) {
      dn++;
      d.options.filter((o) => o.id !== 'missed').forEach((o, i) => drows.push({
        ref: `${P}-D${dn}${'abcdefgh'[i]}`,
        cells: [
          i === 0 ? `${d.category ? `[${d.category}] ` : ''}${d.title}${d.context ? ` — ${d.context}` : ''}${d.showWhen !== undefined ? ` (Only asked when: ${describeCondition(d.showWhen, scenario, sources)})` : ''}` : '〃',
          `${o.label}${o.detail ? ` — ${o.detail}` : ''}${o.availableWhen !== undefined ? ` (Only available when: ${describeCondition(o.availableWhen, scenario, sources)})` : ''}`,
          effectsText(scenario, o.effects),
          [o.result, o.feedback && `Feedback: ${o.feedback}`].filter(Boolean).join(' '),
        ],
      }));
    }
    if (drows.length) sections.push({ title: `Decisions: ${r.title}`, intro: r.brief || '', columns: ['Ref', 'Decision', 'Option', 'Immediate effect', 'What the learner is told', ask], rows: drows });

    const erows = [];
    for (const e of r.events || []) {
      en++;
      e.variants.forEach((v, i) => erows.push({
        ref: `${P}-E${en}${'abcdefgh'[i]}`,
        cells: [
          i === 0 ? `${e.title}${e.when !== undefined ? ` (Only happens when: ${describeCondition(e.when, scenario, sources)})` : ''}` : '〃',
          v.when === undefined ? (e.variants.length > 1 ? 'in every other case' : 'always') : describeCondition(v.when, scenario, sources),
          v.text, effectsText(scenario, v.effects),
        ],
      }));
    }
    if (erows.length) sections.push({ title: `Events and consequences: ${r.title}`, intro: 'For each event the first line whose condition is true is the one the learner gets.', columns: ['Ref', 'Event', 'Happens when', 'What the learner is told', 'Effect', ask], rows: erows });
  }

  if (scenario.report.insights?.length) sections.push({
    title: 'Take-away messages in the report',
    intro: 'These are the general lessons the report states. Check each is true and worded the way you would teach it.',
    columns: ['Ref', 'Shown when', 'Message', ask],
    rows: scenario.report.insights.map((t, i) => ({ ref: `${P}-T${i + 1}`, cells: [describeCondition(t.when, scenario, sources), `${t.title}: ${t.text}`] })),
  });

  if (scenario.glossary) sections.push({
    title: 'Glossary',
    intro: 'Plain-language meanings shown when the learner hovers over a term.',
    columns: ['Ref', 'Term', 'Meaning shown', ask],
    rows: Object.entries(scenario.glossary).map(([k, v], i) => ({ ref: `${P}-G${i + 1}`, cells: [k, v] })),
  });

  if (raw.structure) {
    const s = raw.structure;
    sections.splice(1, 0, {
      title: 'The building model',
      intro: 'Original, simplified geometry made for this simulation. Sizes are in metres. Check they are believable; they do not need to match any real project.',
      columns: ['Ref', 'Item', 'Value', ask],
      rows: [
        ['Column grid along the building', s.gridX.join(', ')], ['Column grid across the building', s.gridZ.join(', ')],
        ['Floor levels (top of slab)', s.floors.map((f) => `${f.name} ${f.top}`).join(', ')],
        ['Slab thickness', s.slabThickness], ['Column size (square)', s.columnSize], ['Beam width × depth (depth includes the slab)', `${s.beamWidth} × ${s.beamDepth}`],
        ...raw.elements.filter((e, i, all) => all.findIndex((x) => x.name === e.name) === i).map((e) => [e.name, e.shape === 'pipe' ? `pipe, ${e.diameter * 1000} mm diameter, centre height ${e.axis === 'y' ? 'vertical' : e.start[1]}` : `${Math.round(Math.abs(e.to[0] - e.from[0]) * 1000)} × ${Math.round(Math.abs(e.to[1] - e.from[1]) * 1000)} × ${Math.round(Math.abs(e.to[2] - e.from[2]) * 1000)} mm, underside at ${Math.min(e.from[1], e.to[1])}`]),
        ['Hints the learner may use', raw.hints],
      ].map((r, i) => ({ ref: `${P}-S${i + 1}`, cells: r.map(String) })),
    });
  }

  if (scenario.report.reflection) sections.push({ title: 'Reflection question', intro: '', columns: ['Ref', 'Question shown at the end', ask], rows: [{ ref: `${P}-R1`, cells: [scenario.report.reflection] }] });

  return { id: scenario.id, title: scenario.title, version: scenario.version, status: scenario.reviewStatus, note: raw.smeNote || '', sections, count: sections.reduce((n, s) => n + s.rows.length, 0) };
}
