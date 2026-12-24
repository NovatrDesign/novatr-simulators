# Phase 1: closed on 24 December 2026

Two browser-based learning simulations for AEC learners: a construction project manager game and a BIM clash review in 3D.
Both are playable drafts. No mentor has approved any of the content, so neither is ready for learners.

Owner: Vignesh Pillai, Head of Learning Design, Novatr.

## Review link

https://novatrdesign.github.io/novatr-simulators/

| Page | Link |
| --- | --- |
| Construction project manager | https://novatrdesign.github.io/novatr-simulators/sims/construction-pm/index.html |
| BIM coordination: clash review | https://novatrdesign.github.io/novatr-simulators/sims/bim-coordination/index.html |
| Review pack on screen | https://novatrdesign.github.io/novatr-simulators/review.html |

**The review link is public and has no login.** Anyone who has the link can open it. This repository is public too, so its files can be read by anyone. Every page shows "Draft: needs SME review" and asks search engines not to list it. That is a label, not a lock.

The link is served from the branch `claude/adoring-einstein-9b4lu0`. Renaming or deleting that branch breaks the link.

## What works

- **Shared base.** Page shell, Novatr brand styling, progress saved in the browser, scoring, and an end-of-run report that links each result to the choice that caused it.
- **Simulation 1, construction project manager.** For Advanced Construction Management. Six stages, 16 decisions, 12 events whose results depend on earlier choices.
- **Simulation 2, BIM coordination.** For the BIM Professional Program for MEP Engineers, Module M13 Coordination & Clash Detection. A two-storey building in 3D with eight clashes (seven hard, one soft) to find and resolve, then a construction stage that shows what each choice cost. A list mode works without 3D.
- **Content in plain data files.** Every number, event, consequence and feedback text is in a `scenario.json` file that can be edited without code (`docs/editing-content.md`).
- **Review pack.** 220 numbered lines: 112 for Simulation 1 and 108 for Simulation 2. Available as `docs/review-pack.md`, `docs/review-pack.csv`, the on-screen review page, and one Excel file per simulation in `docs/for-mentors/`.
- **A small sample scenario** that shows how the shared base works.

## What was tested (24 December 2026)

- **Automatic tests: 14 of 14 pass.** They check the content files for mistakes, play each scenario 3,000 times at random, and confirm every option and event can be reached.
- **Browser play-through on the hosted link: all 33 checks pass.** A real browser (Chromium) played the sample and both simulations to the report on the live address, including clicking clashes in the 3D model, reloading mid-run and "Play again". No browser errors.
- **The three review links** open on the live address and show the draft label.
- **Mentor sheets against content.** The review pack was rebuilt from the content files with no change, and both Excel files match it line for line.
- **3D model geometry.** All eight declared clashes really overlap, every fix clears its clash, and there are no undeclared overlaps.

## What was NOT tested

- **No person has played either simulation.** The target of "finish in 10 to 15 minutes without instructions" is unconfirmed.
- **No mentor or subject expert has reviewed any line.**
- **Other browsers.** Only Chromium was used. Safari, Firefox and Edge are untested.
- **Phones and tablets.** The design is for desktop and laptop only.
- **Screen readers and keyboard-only use** were not checked with real assistive tools.
- **Older or slow laptops** for the 3D view.
- **Running inside the learning platform** (in a frame, or receiving the result message). Only opening the pages directly was tested.
- **The Excel files in Excel or Google Sheets.** They were built and compared by a script, not opened by a person.
- **Print and download buttons** on the report and review page.

## What mentors must approve before a learner sees anything

Every one of the 220 lines in the review pack. All of it was written as an illustrative placeholder by a non-expert, and none of it is an industry standard.

| Simulation | Lines | Reviewer | File |
| --- | --- | --- | --- |
| Construction project manager | 112 | A construction management mentor | `docs/for-mentors/review-construction-pm.xlsx` |
| BIM coordination | 108 | An MEP coordination mentor | `docs/for-mentors/review-bim-coordination.xlsx` |

For each simulation the mentor approves:

1. **The setting**: the made-up project, the learner's role, the budget, duration and building.
2. **Every decision and option**: whether the options are realistic and the wording is right.
3. **Every number**: each cost, delay and quality effect.
4. **Every consequence**: each "if you chose X, then Y happens" rule, including the site problems in Simulation 2.
5. **The scoring**: what counts as full marks and zero marks, and the score bands.
6. **The feedback and take-away messages**, the glossary and the reflection question.
7. Simulation 2 only: **the building model and the eight clashes**, and the two learning points that are not in the course sheets (gravity pipes keep their slope; a clash-free model is not always a correct design).

Until a mentor has approved a simulation, its "Draft: needs SME review" label stays on, and it must not be linked from anywhere learners can reach.

## Still open

- Simulation 1: its module and learning outcomes. The Advanced Construction Management course sheet is still in progress.
- Simulation 2: where inside Module M13 it is used (proposed: at or before the workshop session).
- Brand gaps: no logo file, no Error colour values in the Brain, the web text scale is a proposal. See `docs/assumptions.md`.
- Named mentors for each simulation.

## What Phase 2 should do first

1. **Decide who may see the review link.** It is public today. If learners can reach the page that links to it, either remove that link or move the site behind a login before anything else.
2. **Get the mentor reviews back and apply every correction** to the content files, then rebuild the review pack and re-run the tests.
3. **Watch three to five people play each simulation** with no instructions, and time them. Fix what confuses them.
4. **Get the Advanced Construction Management sheet** and align Simulation 1 to its module, as was done for Simulation 2.
5. Only then change a simulation's status from "needs SME review", one simulation at a time, with the approving mentor's name recorded.

## Where things are

| Need | Look at |
| --- | --- |
| How to run and what is in the repository | `README.md` |
| Everything that was assumed | `docs/assumptions.md` |
| One-page design per simulation | `docs/design-construction-pm.md`, `docs/design-bim-coordination.md` |
| Hosting and platform notes | `docs/hosting.md` |
