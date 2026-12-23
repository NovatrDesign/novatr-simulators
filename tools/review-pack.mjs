// Writes the subject-expert review pack from the content files. Run with: npm run review-pack
// Output: docs/review-pack.md (to read) and docs/review-pack.csv (to open in a spreadsheet and fill in).
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { listScenarioFiles, loadForEngine } from './validate.mjs';
import { buildReview } from '../shared/js/review.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const cell = (t) => String(t ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const csv = (t) => `"${String(t ?? '').replace(/"/g, '""')}"`;

const order = ['construction-pm', 'bim-coordination'];
const files = (await listScenarioFiles()).filter((f) => f.name !== 'sample').sort((a, b) => order.indexOf(a.name) - order.indexOf(b.name));

let md = `# Review pack for subject experts

This file is generated from the simulation content files. Do not edit it by hand: run \`npm run review-pack\` after changing content.

## How to review

- Everything a learner can see or be scored on is listed below, one line per item, each with a reference such as \`CP-D3b\`.
- **All figures, rules and consequences were written as illustrative placeholders by a non-expert. None is an industry standard.** Please check each line.
- For each line, write **OK**, or the correction, in the last column. The spreadsheet version (\`review-pack.csv\`) or the on-screen version (\`review.html\`) may be easier to fill in.
- You do not need to read any code. To see a line in context, play the simulation.
- General questions are listed in \`docs/assumptions.md\`.

`;
const rowsCsv = [['Simulation', 'Section', 'Ref', 'Item', 'Details', 'SME verdict (OK or change)', 'SME comment'].map(csv).join(',')];
let total = 0;

for (const { file } of files) {
  const raw = JSON.parse(await readFile(file, 'utf8'));
  const scenario = await loadForEngine(file);
  const pack = buildReview(scenario, raw);
  total += pack.count;
  md += `\n---\n\n# ${pack.title}\n\nVersion ${pack.version} · Status: **${pack.status}** · ${pack.count} lines to review\n\n> ${pack.note}\n`;
  for (const s of pack.sections) {
    md += `\n## ${s.title}\n\n${s.intro ? `${s.intro}\n\n` : ''}| ${s.columns.join(' | ')} |\n| ${s.columns.map(() => '---').join(' | ')} |\n`;
    for (const r of s.rows) {
      md += `| ${r.ref} | ${r.cells.map(cell).join(' | ')} |  |\n`;
      rowsCsv.push([pack.title, s.title, r.ref, r.cells[0], r.cells.slice(1).join(' | '), '', ''].map(csv).join(','));
    }
  }
}
md += `\n---\n\n${total} lines in total.\n`;
await writeFile(join(root, 'docs/review-pack.md'), md);
await writeFile(join(root, 'docs/review-pack.csv'), '\uFEFF' + rowsCsv.join('\n') + '\n');
console.log(`Review pack written: docs/review-pack.md and docs/review-pack.csv (${total} lines to review).`);
