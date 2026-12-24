# Assumptions and open questions

Vignesh asked for the build to go ahead without stopping for answers. Everything below is something that was **assumed in order to keep going**. Each one is easy to change. Nothing here has been approved.

## Decisions waiting for Vignesh

| # | Question | What was assumed for now | Where to change it |
| --- | --- | --- | --- |
| 1 | Simulation 1: which module, and what are its learning outcomes? | Programme **confirmed 2026-12-24**: Advanced Construction Management. Module unknown. Outcomes are proposals in `design-construction-pm.md`. | The design page and `sims/construction-pm/scenario.json` |
| 2 | Simulation 2: where inside M13 is it used? (Proposed: at or before the M13_L04 workshop.) | Programme **confirmed 2026-12-24**: BIM Professional Program for MEP Engineers. Module **confirmed 2026-12-24**: M13 Coordination & Clash Detection, building on session M05_L04. Learning outcomes **accepted 2026-12-24** (`design-bim-coordination.md`); a subject expert still checks the two that are not in the sheets. | `design-bim-coordination.md`, `sims/bim-coordination/scenario.json` |
| 3 | Which brand colour for each simulation? | Simulation 2 uses Rose, the Brain's MEP colour. Simulation 1 uses Purple (the Brain's colour for combined content), because Construction Management has no track colour in the Brain. | `"track"` in each scenario file: `ARCHI`, `MEP` or `CIVIL` |
| 4 | Text sizes for a web page. The Brain only has slide and Read asset sizes. | A proposed laptop scale (body 16 px, smallest 13 px). | `shared/css/tokens.css`, marked PROPOSED |
| 5 | "Error" colour. It is blank in the Brain. | Orange dark 600 (a Brain colour) stands in for it. | `shared/css/tokens.css`, marked PROPOSED |
| 6 | Novatr logo. There is no logo file in the Brain. | No logo. The header shows the word "Novatr" in Figtree with a small accent square. | `mountShell` in `shared/js/ui.js` and `index.html` |
| 7 | Catways (handwritten font). No font file or licence in the Brain. | The Brain's own fallback, Figtree Medium Italic (rule SD-033). | `--font-hand` in `shared/css/tokens.css` |
| 8 | Which mentors review each simulation, and how do they receive the review pack? | Reviewers **confirmed 2026-12-24**: the mentors in Novatr's system. Named mentors and the way the pack reaches them are not yet decided. | n/a |
| 9 | Where will this be hosted for review? | Nowhere yet. Nothing has been published on GitHub Pages or Vercel. | See `hosting.md` |
| 10 | Should results be sent to the learning platform? | The page announces the result when a run ends, so the platform can pick it up later. Nothing is sent anywhere today. | See `hosting.md` |

## Brand rules used (from the Novatr Brain, read on 2026-12-23)
- Figtree for all text; no third typeface (SD-030).
- Gray, Purple, Rose, Teal, Orange dark, Success and Warning colour values exactly as in `brand/learning-content/tokens.json`.
- Text is Gray 800 and Gray 600, never pure black (RA-009).
- Radius: 120 for pills, 16 for cards, 12 for buttons, 8 for small items (SD-047).
- No shadows (SD-051). Sentence case; capitals only on small labels (RA-011). British/Indian spelling (RA-013). No emoji (RA-022).
- Success means correct, Warning means "think about this" (RA-015).
- Contrast of at least 4.5:1 for body text (SD-178). Because of this, small muted text uses Gray 500 instead of Gray 400, and Teal fills step one shade darker.

These rules were written for slides and Read assets. Applying them to a web page is a judgement that Vignesh should confirm. If it is right, a "simulators" or "web" playbook could be added to the Brain.

## Content assumptions (for subject experts)
- The projects, buildings, people and suppliers are made up.
- Every figure (costs, weeks, days, quality points, sizes) is an illustrative placeholder. None is taken from a code, standard, rate book or real project.
- Every consequence ("if you do X, Y happens") is a plausible teaching simplification, not a rule of the industry.
- The "who should move" guidance in Simulation 2 (services before structure, small before large, gravity pipes keep their slope, planned sleeves through beams) is general teaching guidance that needs an expert's wording.
- Currency is Indian rupees in lakh. Weeks and days are working estimates.
- No Autodesk sample models or other third-party model files are used. The 3D building is generated from numbers in the data file.

The full line-by-line list is in `review-pack.md` (212 lines).

## Third-party items in the repo (all free)
| Item | Licence | Why |
| --- | --- | --- |
| Figtree font files (`shared/fonts/`) | SIL Open Font License 1.1 | The brand typeface, stored locally so no outside service is called |
| three.js (`shared/vendor/three/`) | MIT | Draws the 3D model in Simulation 2 |

No other libraries are used. Nothing is loaded from the internet when a simulation runs.
