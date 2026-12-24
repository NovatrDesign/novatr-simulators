# Changing the content of a simulation

You do not need to touch any code. All the words and numbers live in one file per simulation:

- `sims/construction-pm/scenario.json`
- `sims/bim-coordination/scenario.json`
- `sims/sample/scenario.json` (a tiny example to learn from)

Open the file in any text editor (or edit it on GitHub with the pencil button). Change the text between the quote marks or the numbers, save, then run the check below.

## After every change

```bash
npm run check
```

It reads every content file and tells you in plain words if something is wrong, for example a missing comma, a misspelt name, or an option that can never be reached.

```bash
npm test
```

This also plays each simulation 3,000 times automatically to make sure every path still finishes.

```bash
npm run review-pack
```

This rebuilds the review pack for subject experts so it matches your change.

## The parts of a round-based scenario (Simulation 1 and the sample)

**Metrics** are the numbers the learner is scored on.

```json
{ "id": "cost", "label": "Forecast cost", "prefix": "₹ ", "suffix": " lakh",
  "start": 1000, "plan": 1000, "betterWhen": "lower",
  "scoring": { "full": 1010, "zero": 1120 }, "weight": 1 }
```

- `start`: the value at the beginning. `plan`: what it is compared against on screen.
- `scoring`: at `full` or better the learner gets 100 for this number; at `zero` or worse they get 0.

**Rounds** are the stages. Each has `decisions` and `events`.

**A decision** has a `title`, an optional `context`, and `options`. Each option has:

| Field | Meaning |
| --- | --- |
| `label`, `detail` | What the learner reads before choosing |
| `effects` | What changes straight away, for example `{ "cost": 6, "time": -1 }` |
| `setFlags` | Names this choice switches on, so later events can react, for example `["rain.ready"]` |
| `result` | One or two sentences shown right after confirming |
| `feedback` | The explanation shown in the end report |
| `availableWhen`, `lockedReason` | Optional. Greys the option out unless a condition is true |

A decision can have `showWhen` so it is only asked in some runs.

**An event** has a `title` and a list of `variants`. The first variant whose `when` is true is the one that happens, so put the most specific first and a catch-all (no `when`) last.

```json
{ "id": "rain", "title": "Four days of heavy rain", "variants": [
  { "when": { "all": ["rain.ready", "sched.float"] }, "tone": "good", "text": "…", "because": ["monsoon", "schedule"], "effects": {} },
  { "tone": "bad", "text": "…", "because": ["monsoon", "schedule"], "effects": { "cost": 14, "time": 3 } }
] }
```

- `tone`: `good`, `warn`, `bad` or `neutral`. It sets the colour and icon.
- `because`: the ids of the decisions that led here. The learner sees "Because earlier you chose: …".

**Conditions** (`when`, `showWhen`, `availableWhen`) can be:

| Written as | True when |
| --- | --- |
| `"rain.ready"` | that flag was switched on by an earlier choice |
| `{ "not": "rain.ready" }` | it was not |
| `{ "all": [ … ] }` | every condition in the list is true |
| `{ "any": [ … ] }` | at least one is true |
| `{ "chose": "steel:cheap" }` | the learner picked option `cheap` in decision `steel` |
| `{ "metric": "time", "gt": 48 }` | a number passes a test (`gt`, `gte`, `lt`, `lte`) |

**Report** holds the score `bands`, the `insights` (take-away messages, each with a `when`), and the `reflection` question.

**Glossary** is a list of terms and plain meanings. The first use of each term on a screen gets a dotted underline and shows the meaning on hover.

## The extra parts of the BIM coordination scenario

- `structure`: the column grid, floor levels and sizes. Columns, beams and slabs are generated from these.
- `elements`: every duct, pipe, tray and unit. A box is given by two opposite corners (`from`, `to`). A pipe is given by the centre of one end (`start`), its direction (`axis`), `length` and `diameter`. Units are metres; x runs along the building, y is up, z runs across.
- `clashes`: each has a `clashKind` ("Hard clash" or "Soft clash", shown next to its label), names the two `elements` that clash, the point where they meet (`at`), three `options`, and `ifMissed`.
  - An option can have `moves` (how the model changes when it is chosen) and `onSite` (what it causes during construction).
- `npm run check` also checks the geometry: every listed clash must really overlap, every fix that moves something must really clear it, and nothing may overlap that is not on the clash list.

## Adding a new round-based simulation

1. Copy the `sims/sample` folder and rename it.
2. Edit `scenario.json`. Give it a new `"id"`.
3. Add a link to it on `index.html`.
4. Run `npm run check` and `npm test`.

No code is needed for a new simulation of this kind.

## Rules to keep

- Leave `"reviewStatus": "needs SME review"` in place until a subject expert has approved the content. Only then change it.
- When content changes in a way that affects scoring, raise `"version"` (for example `0.1` to `0.2`). Saved runs from the old version are then ignored.
- Never present an invented figure as a real industry standard.
