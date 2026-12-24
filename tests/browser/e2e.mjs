// Plays every simulation from start to finish in a real browser (Chromium via Playwright).
// Run with: npm run test:browser     Needs Playwright to be installed on the machine (free).
// Screenshots are saved if you pass a folder: npm run test:browser -- ./screenshots
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch {
  try { ({ chromium } = createRequire('/opt/node-tools/')('playwright')); } catch { console.log('Playwright is not installed, so the browser test was skipped.'); process.exit(0); }
}

const shots = process.argv[2] || null;
if (shots) mkdirSync(shots, { recursive: true });
const port = 4273;
const server = spawn(process.execPath, [fileURLToPath(new URL('../../tools/serve.mjs', import.meta.url))], { env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 700));
// Set SIM_BASE_URL to test a hosted copy, for example https://example.org/novatr-simulators
const base = (process.env.SIM_BASE_URL || `http://localhost:${port}`).replace(/\/$/, '');

const proxy = process.env.SIM_BASE_URL && (process.env.HTTPS_PROXY || process.env.https_proxy);
const browser = await chromium.launch(proxy ? { proxy: { server: proxy } } : {});
const failures = [];
const check = (ok, message) => { console.log(`${ok ? '  ok  ' : '  FAIL'}  ${message}`); if (!ok) failures.push(message); };

async function open(path) {
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(base + path);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  return { page, errors };
}
const snap = async (page, name) => { if (shots) await page.screenshot({ path: `${shots}/${name}.png` }); };

// ----- Round-based simulations -----
async function playRounds(path, name, pick) {
  console.log(`\n${name} (${pick} option each time)`);
  const { page, errors } = await open(path);
  await page.waitForSelector('#start');
  await snap(page, `${name}-intro`);
  await page.click('#start');
  let rounds = 0, decisions = 0;
  for (let guard = 0; guard < 40; guard++) {
    await page.waitForSelector('#confirm, #next, .score-ring');
    if (await page.$('.score-ring')) break;
    if (await page.$('#confirm')) {
      for (const d of await page.$$('.decision')) {
        const inputs = await d.$$('.option:not(.option--locked) input');
        await inputs[pick === 'first' ? 0 : inputs.length - 1].check();
        decisions++;
      }
      if (rounds === 0) await snap(page, `${name}-decisions`);
      await page.click('#confirm');
      await page.waitForSelector('#next');
      if (rounds === 1) await snap(page, `${name}-outcome`);
      rounds++;
    }
    await page.click('#next');
  }
  check(Boolean(await page.$('.score-ring')), 'reaches the report');
  check(decisions > 0, `made ${decisions} decisions over ${rounds} stages`);
  const score = Number(await page.$eval('.score-ring__num', (e) => e.firstChild.textContent));
  check(score >= 0 && score <= 100, `score shown: ${score}`);
  await snap(page, `${name}-report-${pick}`);
  // The run is saved: a reload should come back to the report, and "Play again" to the start.
  await page.reload();
  check(Boolean(await page.waitForSelector('.score-ring', { timeout: 3000 }).catch(() => null)), 'report is still there after a reload');
  await page.click('text=Play again');
  check(Boolean(await page.waitForSelector('#start', { timeout: 3000 }).catch(() => null)), '"Play again" returns to the start');
  check(errors.length === 0, `no errors in the browser${errors.length ? ': ' + errors.join(' | ') : ''}`);
  await page.close();
  return score;
}

// ----- BIM coordination -----
async function playBim(name, { find, optionIndex }) {
  console.log(`\n${name}`);
  const { page, errors } = await open('/sims/bim-coordination/');
  await page.waitForSelector('#start');
  await page.click('#start');
  await page.waitForSelector('.viewport canvas');
  await page.waitForTimeout(600);
  await snap(page, `${name}-model`);
  const clashes = await page.evaluate(() => window.simDebug.raw.clashes.map((c) => ({ id: c.id, at: c.at, level: window.simDebug.raw.elements.find((e) => e.id === c.elements[0])?.level || 'all' })));
  await page.click('[data-tool="xray"]');
  let found = 0;
  for (const c of clashes.slice(0, find)) {
    await page.click(`[data-tool="Show:${c.level}"]`).catch(() => {});
    await page.click('[data-tool="View:corner"]');
    await page.waitForFunction(() => !window.simDebug.getViewer().isMoving());
    await page.waitForTimeout(120);
    const p = await page.evaluate((at) => window.simDebug.getViewer().project(at), c.at);
    await page.mouse.click(p.x, p.y);
    const ok = await page.waitForSelector(`#clash-detail[data-clash="${c.id}"]`, { timeout: 2500 }).catch(() => null);
    if (!ok) { check(false, `clicking clash ${c.id} in the model reports it`); continue; }
    found++;
    const options = await page.$$('#clash-detail .option input');
    await options[Math.min(optionIndex, options.length - 1)].check();
    await page.click('#apply');
    await page.waitForSelector('#clash-detail .status--good');
    if (found === 1) { await page.waitForTimeout(900); await snap(page, `${name}-resolved`); }
    await page.waitForFunction(() => !window.simDebug.getViewer().isMoving());
  }
  check(found === find, `found and resolved ${found} of ${find} clashes by clicking the model`);
  check((await page.textContent('#found-count')) === String(find), 'the counter matches');
  if (find < clashes.length) {
    await page.click('#hint');
    check((await page.textContent('#hint')).includes('2 left'), 'a hint is used up');
  }
  await page.click('#finish');
  await page.click('dialog >> text=Start construction');
  await page.waitForSelector('#next');
  await page.waitForTimeout(500);
  await snap(page, `${name}-site`);
  const problems = await page.$$eval('.outcome--bad', (els) => els.length);
  check(find === clashes.length ? true : problems >= clashes.length - find, `${problems} site problems shown`);
  await page.click('#next');
  await page.waitForSelector('.score-ring');
  const score = Number(await page.$eval('.score-ring__num', (e) => e.firstChild.textContent));
  check(score >= 0 && score <= 100, `score shown: ${score}`);
  await snap(page, `${name}-report`);
  check(errors.length === 0, `no errors in the browser${errors.length ? ': ' + errors.join(' | ') : ''}`);
  await page.close();
  return score;
}

try {
  console.log('Home page');
  { const { page, errors } = await open('/'); check((await page.$$('a[href*="sims/"]')).length >= 2, 'lists the simulations'); await snap(page, 'home'); check(errors.length === 0, 'no errors in the browser'); await page.close(); }
  await playRounds('/sims/sample/', 'sample', 'first');
  const a = await playRounds('/sims/construction-pm/', 'construction-pm', 'first');
  const b = await playRounds('/sims/construction-pm/', 'construction-pm', 'last');
  check(a !== b, `different choices give different scores (${a} and ${b})`);
  const good = await playBim('bim-coordination-all', { find: 8, optionIndex: 0 });
  const poor = await playBim('bim-coordination-few', { find: 3, optionIndex: 2 });
  check(good > poor, `finding and fixing everything scores higher (${good}) than missing most (${poor})`);
} finally {
  await browser.close();
  server.kill();
}
console.log(failures.length ? `\n${failures.length} check(s) failed.` : '\nAll browser checks passed.');
process.exit(failures.length ? 1 : 0);
