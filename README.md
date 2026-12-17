# IGCSE History 0470 / 0977 — The Interwar Years (1918–1936)

An interactive revision app for the two Cambridge IGCSE History Core key questions on the interwar years,
aligned to the **2027–28 syllabus** (unchanged from 2024–26):

1. **Was the Treaty of Versailles fair?** — the Big Three's aims, why they did not get everything they wanted,
   the impact on Germany to the end of 1923, and whether the treaty could be justified at the time.
2. **To what extent was the League of Nations a success?** — organisation and membership, peacekeeping in the 1920s
   (Vilna, Åland, Corfu, Bulgaria), humanitarian work, and the Depression, Manchuria and Abyssinia.

Paper 2 source practice here covers **Manchuria and Abyssinia**. Note: in 2028 these key questions are examined in Paper 1; the Option B Paper 2 prescribed topics are Hitler’s foreign policy (June 2028) and the Cold War (November 2028). Versailles is the Paper 2 topic in November 2027.

## Use it

- **Offline single file:** open `IGCSE_History_Revision.html` to use the revision material without a connection.
- **Development version:** open `index.html` — it loads the files in `src/` directly. No server or install needed.

## What's inside

| Page | Purpose |
|---|---|
| Overview | Rotating event globe, verified 2027–28 exam intelligence, key questions, search, the study loop |
| Revision notes | Every official focus point: the central argument, must-know evidence, both sides, a model judgement, traps, linked cards, practice questions, and historians’ interpretations |
| Recall drill | 73 spaced-repetition flashcards (Leitner boxes) filterable by key question or focus point; keyboard shortcuts |
| Event cards · Mindmap · Timeline · Link maps | 49 event cards with ranked causes/consequences, causal chains, comparison pairs and a judgement bank |
| Exam technique | Papers, AO weightings, command words, level descriptors, eight analytical moves, sentence upgrades, paragraph anatomy, planning, must-know facts |
| Paper 1 | 37 questions (a/b/c) covering every focus point, each with a 2-minute plan, a top-level model answer (annotated by AO), why it works, a weaker answer and the level ladder |
| Paper 2 | Manchuria and Abyssinia source packs with practice questions, model answers, level examples, provenance checks and PRICY/WHIRL drills |
| Self-test | Shuffled questions (filter by part), self-assessment against level criteria, trend chart |
| Reference · Timer | Fourteen Points, every Versailles clause, phrase banks, textbook source index; exam-pace timer |

## Project structure

```
index.html              entry point — loads data, then core, then pages, then the router
src/css/styles.css
src/data/               pure content — edit these to change what the app teaches
  cards.js              event cards
  cards-context.js      extra ranked causes/effects per card
  links.js              causal edges, topic metadata (pairs, chains), judgement bank
  syllabus.js           key questions, focus points + argued notes, AOs, command words, analytical moves
  paper1.js             technique, level ladders and the Paper 1 question bank (schema documented at the top)
  paper2-manchuria.js   Manchuria primary sources, context, questions and drills
  paper2.js             Abyssinia sources, questions and drills, plus shared Paper 2 guidance
  reference.js          Fourteen Points, treaty clauses, starters, must-know facts, checklist
  exam2028.js           verified 2027–28 exam intelligence, historians’ views, recall flashcards
src/js/core.js          state, storage, HTML helpers, page/action registry
src/js/pages/*.js       one file per page; each calls registerPage() and registerAction()
src/js/fx.js            visual effects (background field, globe, cursor, scramble, reveal, HUD)
src/js/main.js          router and event wiring
assets/                 images (inlined by the build)
tools/check.mjs         validates content cross-references and renders every page in a stub DOM
tools/build.mjs         produces the single-file IGCSE_History_Revision.html
```

### Common changes

- **Add a Paper 1 question:** append an object to `bank` in `src/data/paper1.js` (`part`, `card`, `focus`, `q`, `plan`, `answer`, `why`, `weak`).
- **Add an event card:** append to `cards` in `src/data/cards.js`, then connect it with edges in `src/data/links.js`.
- **Add a page:** create `src/js/pages/name.js` that calls `registerPage('id', { label, render, after? })`, and add a `<script>` tag to `index.html` (nav order = script order).

Then run:

```
npm run check    # validate content and render every page
npm run build    # check, then regenerate IGCSE_History_Revision.html
```

## Notes

- Textbook page references use the printed page numbers of the source extract; statistics follow the textbook.
- The textbook misdates the Kapp Putsch to 1923; it was March 1920 (corrected throughout).
- Coverage ends with Abyssinia (July 1936).
