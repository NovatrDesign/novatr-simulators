# One-page design: BIM coordination (clash review)

Status: **draft.** Programme confirmed by Vignesh on 2026-12-24. Module confirmed by Vignesh on 2026-12-24: M13 Coordination & Clash Detection. Learning outcomes are drawn from the course master sheets and still to confirm. Scoring still to confirm. A subject expert must check every clash, rule and number (see `review-pack.md`).

## Who it is for
Learners on the BIM Professional Program for MEP Engineers (programme confirmed by Vignesh on 2026-12-24). The page uses the MEP brand colour (Rose).

## Where it sits in the course
Read from the two C57 course master sheets Vignesh shared on 2026-12-24. Vignesh confirmed Module M13 as the home on 2026-12-24. Where exactly inside M13 it is used (proposed: at or before the workshop session) is still open.

| Course item | Sheet | Why it fits |
| --- | --- | --- |
| **Module M13, Coordination & Clash Detection** (Studio S07, sessions M13_L01 to M13_L03) | Common BIM sheet (PH01) | The module is about finding, managing and resolving clashes. Proposed home: before or at the M13 workshop session (M13_L04). |
| Session M05_L04, MEP Coordination & Corridor Sections | MEP sheet | Teaches service zones and the priority order of coordination, which is the reasoning behind "which service should move". Learners have met it before M13. |

M13 is marked "Global" in the sheet, so it is shared by the Architecture, Civil and MEP tracks. The simulation could serve all three with a change of brand colour.

## Learning outcomes (proposed)
The sheets do not list learning outcomes as sentences. They list a module description, concepts and skills. The outcomes below are written from those, and each names the course concept it practises.

After one or two runs the learner can:
1. Find clashes between structure and services in a federated model by isolating floors and disciplines. *(M13_L01: Clashes & importance of Clash Detection; Navigating models)*
2. Tell a hard clash from a soft clash, and treat a soft clash as a real one. *(M13_L01 quiz)*
3. Decide which element should move: structure stays, large and less flexible services are placed first, smaller ones cross over, and gravity pipes keep their slope. *(M05_L04: Priority Order of Coordination. The gravity rule is my addition and is not in the sheets.)*
4. Review and resolve each clash, and know when the right step is a question to another discipline, not a redesign. *(M13_L03: Reviewing & Resolving Clashes; skill: Collaboration & Coordination)*
5. Explain why a fix in the model costs far less than the same fix on site. *(S07 description: "resolving issues early to save time and reduce costs")*
6. Recognise that a clash-free model is not automatically a correct design. *(My addition; not in the sheets.)*

Skills from the sheet that it exercises: Problem Solving, Attention to Details, Collaboration & Coordination, Analytical Thinking.

## What the course teaches that the simulation does not
The simulation practises judgement. It does not teach software steps. Not covered today:
- Navisworks and Forma steps: file types (NWC, NWF, NWD), search sets, clash tests, tolerance settings, publishing.
- Issue management: assigning a clash to a person, status, comments (M13_L03).
- Named service zones and corridor sections (M05_L04).

Two of these could be added later with the same data, if wanted: an "assign to a discipline and track status" step, and a corridor section view.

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
| C6 | Riser through a floor slab | Hard, needs a question | Close a clash on evidence, not on assumption |
| C7 | Pipe in a unit's access space | Soft | Maintenance space is part of the design |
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
1. Are the learning outcomes above acceptable, and where inside M13 should it be used (proposed: at or before the M13_L04 workshop)?
2. Should learners be told how many clashes there are? Today they are not told while searching.
3. Is "find by eye" the right emphasis, or should the simulation show an automatic clash report that the learner sorts and prioritises? Both are possible with the same data.
