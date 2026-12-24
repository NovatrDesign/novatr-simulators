# One-page design: BIM coordination (clash review)

Status: **draft.** Programme confirmed by Vignesh on 2026-12-24: BIM for MEP. Module, learning outcomes and scoring still to confirm. A subject expert must check every clash, rule and number (see `review-pack.md`).

## Who it is for
Learners on BIM for MEP (confirmed by Vignesh on 2026-12-24). ASSUMPTION: it sits in a module on clash detection and coordination. The module is not yet named. The page uses the MEP brand colour (Rose).

## Learning outcomes (proposed)
After one or two runs the learner can:
1. Spot clashes between structure and services in a 3D model by isolating floors and disciplines.
2. Tell apart a hard clash (two solid things), a clearance clash (access space), and a clash that needs a question, not a redesign.
3. Decide which element should move: services before structure, small and flexible before large, and gravity pipes keep their slope.
4. Explain why a fix on the drawing costs far less than the same fix on site.
5. Recognise that a clash-free model is not automatically a correct design.

## What the learner does
1. **Find.** A two-storey concrete frame (18 m × 12 m, original simple geometry) with ducts, pipes, sprinklers and cable trays. The learner turns the model, switches floors and disciplines on and off, and clicks where two things pass through each other. Three hints are available.
2. **Resolve.** Each clash found offers three ways to deal with it. The model moves to show the fix, and cost, delay and quality update.
3. **Build.** When the learner closes the review, construction starts. Clashes that were missed, left for site, or fixed badly cause site problems.
4. **Report.** Design-stage cost against site cost for every clash, and what to take away.

## The eight clashes
| # | Clash | Type | Point it teaches |
| --- | --- | --- | --- |
| C1 | Main duct into a beam | Hard | Services move, structure stays |
| C2 | Chilled water pipe through a duct | Hard | The smaller service moves |
| C3 | Drain crossing a cable tray | Hard | Gravity pipes keep their slope; a clash-free model can still be wrong |
| C4 | Sprinkler pipe into a column | Hard | Drafting slips are cheap to fix on the drawing |
| C5 | Cable tray overlapping a duct for 13 m | Hard, long | Long clashes are the costliest to find on site |
| C6 | Riser through a floor slab | Needs a question | Close a clash on evidence, not on assumption |
| C7 | Pipe in a unit's access space | Clearance | Maintenance space is part of the design |
| C8 | Rainwater pipe through a beam | Hard | A planned sleeve, checked by the engineer, can be the right answer |

One extra consequence links choices together: lowering services in two or more places gets the ceiling layout rejected.

## Scoring
| Measure | Starts | Full marks | Zero marks |
| --- | --- | --- | --- |
| Clashes dealt with | 0 of 8 | 8 | 2 or fewer |
| Extra cost | ₹ 0 | ₹ 2 lakh or less | ₹ 28 lakh or more |
| Delay | 0 days | 2 days or less | 28 days or more |
| Design quality | 80 / 100 | 82 or more | 55 or less |

Overall score = the average of the four. Bands: 85+, 60+, 35+, below 35.

## Why 3D here
Seeing where things cross in space is the skill being taught, so this simulation uses a 3D view. Simulation 1 has no 3D because it would not help understanding there. If a browser cannot show 3D, the learner can still work through the clashes from a list.

## Open questions for Vignesh
1. Which module of BIM for MEP does this support, and what are its learning outcomes? (The outcomes above are proposals.)
2. Should learners be told how many clashes there are? Today they are not told while searching.
3. Is "find by eye" the right emphasis, or should the simulation show an automatic clash report that the learner sorts and prioritises? Both are possible with the same data.
