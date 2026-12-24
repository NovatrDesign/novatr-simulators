# Novatr Simulators

Browser-based simulations where a learner makes decisions and sees the consequences.

Owner: Vignesh Pillai, Head of Learning Design, Novatr.

**Phase 1 closed on 24 December 2026.** For the state of the build, what was and was not tested, and what mentors must approve, read [`PHASE-1.md`](PHASE-1.md).

> **Status: draft.** Every number, rule and consequence in these simulations is an illustrative placeholder written by a non-expert. Nothing here should reach learners until a subject expert has approved it. Start with `docs/review-pack.md`.

## What is here

| Simulation | What the learner does | Folder |
| --- | --- | --- |
| Construction project manager | Runs a building project through six stages: programme, procurement, resources, risk, change and handover. Ends with a report linking results to choices. | `sims/construction-pm` |
| BIM coordination: clash review | Finds clashes in a 3D model of a small building, chooses how to resolve each, then sees what happens during construction. | `sims/bim-coordination` |
| Sample | A two-minute scenario that shows how the shared base works. Not for learners. | `sims/sample` |

## See it on your own computer

You need Node (free, from nodejs.org). Nothing else is installed.

```bash
npm start
```

Then open http://localhost:4173 in your browser. Press Ctrl+C in the terminal to stop.

## How it is built

- A static website: no server, no login, no AI at run time, no build step.
- **One shared base** in `shared/`: the page shell, brand styling, the engine (state, conditions, effects, events, scoring), saving, and the end-of-run report.
- **One folder per simulation** in `sims/`.
- **All scenario content lives in plain data files** (`scenario.json`). Subject experts can change words and numbers without touching code. See `docs/editing-content.md`.
- 3D is used only in the BIM simulation, where seeing things in space is the point.
- Brand colours, fonts and shapes come from the Novatr Brain repo (`NovatrDesign/novatr-brain`).

```
index.html                 Home page
review.html                Review pack on screen, for subject experts
shared/css                 Brand tokens and shared styles
shared/js                  engine.js (logic), ui.js, runner.js, report.js, review.js
shared/fonts, vendor       Figtree and three.js, stored locally
sims/<name>/scenario.json  The content of one simulation
sims/bim-coordination      Also has the 3D viewer (viewer.js) and model builder (model.js)
tools/                     Preview server, content checker, review pack builder
tests/                     Automatic tests
docs/                      Designs, assumptions, guides, review pack
```

## Documents

| File | For whom | What |
| --- | --- | --- |
| `docs/design-construction-pm.md` | Vignesh | One-page design: outcomes, decisions, scoring |
| `docs/design-bim-coordination.md` | Vignesh | One-page design: outcomes, clashes, scoring |
| `docs/assumptions.md` | Vignesh | Everything that was assumed, and the questions still open |
| `docs/review-pack.md` and `.csv` | Subject experts | Every number, rule and consequence, one line each |
| `docs/editing-content.md` | Subject experts, content team | How to change content without code |
| `docs/hosting.md` | Engineering | How to host it and receive results |

## Checking your changes

```bash
npm run check
```
Checks every content file and the 3D geometry, and explains problems in plain words.

```bash
npm test
```
Runs the check, then plays every simulation thousands of times automatically.

```bash
npm run test:browser
```
Plays every simulation in a real browser (needs Playwright, free; skipped if missing).

```bash
npm run review-pack
```
Rebuilds `docs/review-pack.md` and `docs/review-pack.csv` from the content files.

## Milestones

| # | Milestone | State |
| --- | --- | --- |
| 1 | One-page design for each simulation | Drafted; programmes confirmed; Simulation 2 confirmed for course module M13, outcomes accepted; Simulation 1 module and outcomes waiting for its course sheet |
| 2 | Shared base with a tiny sample scenario | Built |
| 3 | Simulation 1 playable from start to finish | Built |
| 4 | Simulation 2 playable | Built |
| 5 | Review pack for subject experts | Built; not yet reviewed by anyone |

## Ground rules

- Explain in plain words. Ask Vignesh when a link, file, access or decision is missing.
- Use only free tools.
- Mark every number, rule and consequence as needing SME review. Never present an invented figure as an industry standard.
- No Autodesk sample models or other third-party model files. Geometry is simple and original.
