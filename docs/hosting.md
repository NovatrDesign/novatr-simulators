# Hosting notes for the engineering team

## What this is
A static website. There is no server code, no database, no login, no build step and no AI at run time. Copy the repository's files to any static host and it works.

Files needed at run time: `index.html`, `review.html`, `shared/`, `sims/`. Everything else (`docs/`, `tools/`, `tests/`, `package.json`) is for the team.

## Review copy for mentors
A draft copy is hosted free on GitHub Pages, straight from this repository's branch: https://novatrdesign.github.io/novatr-simulators/

It has no login, so anyone with the link can open it. It is for mentors reviewing the content, not for learners. It updates by itself a minute or two after each upload to the branch. To test it:

```bash
SIM_BASE_URL=https://novatrdesign.github.io/novatr-simulators npm run test:browser
```

## Requirements
- Served over http or https (the pages load their content files with `fetch`, so opening a file directly from disk does not work).
- A current browser. Simulation 2 uses WebGL for the 3D view and falls back to a list if WebGL is missing.
- Nothing is loaded from other domains. Fonts and the 3D library are in the repo.

## Putting a simulation inside the learning platform
Each simulation is its own page and can be shown in an iframe:

```html
<iframe src="https://YOUR-HOST/sims/construction-pm/" title="Construction project manager" style="width:100%;height:800px;border:0"></iframe>
```

When a learner finishes, the page sends its result to the page that contains it:

```js
window.addEventListener('message', (event) => {
  // In production, check event.origin is your simulator host.
  if (event.data && event.data.type === 'novatr-sim-result') {
    console.log(event.data.scenarioId, event.data.overallScore, event.data.band);
  }
});
```

The result contains: `scenarioId`, `scenarioVersion`, `reviewStatus`, `finishedAt`, `durationSeconds`, `overallScore` (0 to 100), `band`, `metricScores`, `metrics`, `choices`, and `extra` (Simulation 2: which clashes were found and how many hints were used). No personal data is collected or sent.

The same result is also raised on the page as a `novatr-sim-complete` event, and the learner can download it as a file from the report.

## What is stored in the learner's browser
Only in `localStorage`, on the learner's own device:
- the run in progress, so a reload does not lose it (`novatr-sim:<id>:<version>`)
- the scores of earlier attempts (`novatr-sim-attempts:<id>`)
- a reviewer's marks on the review page (`novatr-sim-review:<id>:<version>`)

## Before going live
- A subject expert must approve the content. Until then every page shows "Draft: needs SME review", and pages carry `noindex` so search engines skip them.
- Decide whether `review.html` and `sims/sample/` should be published at all. They are for the team.
- If the platform sets a Content Security Policy, the pages need `script-src 'self'` with inline module scripts allowed (or move the small inline scripts in each `index.html` into files), and an import map is used on the BIM page.

## Checks
```bash
npm run check
```
```bash
npm test
```
```bash
npm run test:browser
```
The browser test needs Playwright (free) on the machine and is skipped if it is not there.
