# IGCSE History 0470 / 0977 — The Interwar Years (1918–1936)

An interactive revision app for the two Cambridge IGCSE History Core key questions on the interwar years,
aligned to the **2024–26 and 2027–28 syllabuses**:

1. **Was the Treaty of Versailles fair?** — the Big Three's aims, why they did not get everything they wanted,
   the impact on Germany to the end of 1923, and whether the treaty could be justified at the time.
2. **To what extent was the League of Nations a success?** — organisation and membership, peacekeeping in the 1920s
   (Vilna, Åland, Corfu, Bulgaria), humanitarian work, and the Depression, Manchuria and Abyssinia.

> **Exam note:** *Was the Treaty of Versailles fair?* is the Paper 2 prescribed source topic for **November 2027**
> (and March 2027 in India). The Paper 2 page puts the Versailles practice paper and context bank first.

## Use it

- **Offline single file:** open `IGCSE_History_Revision.html` — everything (styles, scripts, cartoon) is inlined.
- **Development version:** open `index.html` — it loads the files in `src/` directly. No server or install needed.

## What's inside

| Page | Purpose |
|---|---|
| Revision notes | Every official focus point: the central argument, must-know evidence, both sides, a model judgement, traps, linked cards and practice questions |
| Event cards · Mindmap · Timeline · Link maps | 49 event cards with ranked causes/consequences, causal chains, comparison pairs and a judgement bank |
| Exam technique | Papers, AO weightings, command words, level descriptors, eight analytical moves, sentence upgrades, paragraph anatomy, planning, must-know facts |
| Paper 1 | 37 questions (a/b/c) covering every focus point, each with a 2-minute plan, a top-level model answer (annotated by AO), why it works, a weaker answer and the level ladder |
| Paper 2 | Six question types with frames and traps, provenance checks, the Versailles context bank, a full Versailles practice paper, PRICY/WHIRL drills and the Abyssinia pack |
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
  paper2.js             source packs, question types, Versailles context bank, practice paper
  reference.js          Fourteen Points, treaty clauses, starters, must-know facts, checklist
src/js/core.js          state, storage, HTML helpers, page/action registry
src/js/pages/*.js       one file per page; each calls registerPage() and registerAction()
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
