---
status: planned
---

# Slice 3 — Open data for N5 and N4, and the credits screen

**Delivers**
- `scripts/sources/`: the source files with their licences (`yomitan-jlpt-vocab` N5 and N4 word lists and corrected spellings;
  Waller's N5 and N4 kanji lists; a KANJIDIC2 extract for the JLPT kanji).
- `scripts/src/jlpt-data/`: the generator (`pnpm --filter @workspace/scripts run jlpt-data`), a kana → romaji converter with the
  app's conventions, and `glosses/n5.tsv`, `glosses/n4.tsv`: one pt-BR meaning per word, written for Koto.
- `artifacts/koto/src/data/open/`: `LICENSE.md` (CC BY-SA 4.0 and the attribution), `jlpt/n5/{vocab,kanji}.json`,
  `jlpt/n4/{vocab,kanji}.json`, and nothing else.
- `src/data/jlptLevels.ts`: `loadLevel(level)` with a dynamic `import()` per level.
- `/trilha/n5` and `/trilha/n4`: the level page, with the word list (kana, kanji, romaji, meaning, speech button) and the kanji
  list (readings, strokes, meaning), searchable.
- `/creditos`: every source, its licence, a link to it and to the licence, and what Koto changed. Linked from the footer and from
  the level pages. KanjiVG is credited here.

**Needs** nothing (it is independent of slices 1 and 2; the path links to the level pages once both are in).

**Tests**
- The generator's own check: the romaji of 30 fixed words; counts per level equal the source rows; no word without a gloss; no
  duplicate id.
- `pnpm run build` exits 0, and the build output has a separate chunk per level file.
- In the browser: `/trilha/n5` lists 684 words and 79 kanji; the network panel shows the N4 chunk only after opening N4.

**Done when** the checks pass and `/creditos` names every source the app uses.

**Maintenance.** The EDRDG asks for reasonably current data. Refreshing is: download the new source files into `scripts/sources/`,
run the generator, read the diff.
