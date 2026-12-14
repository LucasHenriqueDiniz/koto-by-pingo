---
name: learning-content
description: Add, edit or check the learning data of Pingo Japonês (formerly Koto) - vocabulary words, kanji, kana words and JLPT mock-exam questions or whole exams (artifacts/koto/src/data). Use for any change to that data, a new JLPT level or batch, or a review of whether the content is consistent.
---

# Learning content

The data is plain TypeScript in `artifacts/koto/src/data/`, typed by `src/types/`. The types already refuse
a missing field. What they do not see is an id that repeats, a link to nothing, or a wrong answer key, and
a learner cannot tell a wrong reading from a right one. So the bar is: every reading and meaning is correct
Japanese, both languages are written, and the checks below pass.

## What each file needs

**`vocabulary.ts`**: `{ id: 'v-046', japanese, kana, romaji, meaningPt, meaningEn, category, level }`.
- `category` is a pt-BR value from the existing set. A new category also needs its label in
  `strings/pt-BR/vocabulary.ts` and `strings/en/vocabulary.ts`; without one the raw pt-BR value shows in the
  English interface, and nothing fails.
- `romaji` spells long vowels out (`okaasan`, `gakkou`, `ookii`) and writes は as `wa` where it is read that way
  (`konnichiwa`).
- If the word uses a kanji that is in `kanji.ts`, list it in `kanjiIds`.

**`kanji.ts`**: ids are `kj-NNN`, sequential. `onyomi` is in katakana, `kunyomi` in hiragana.
- Show the kanji in a word: `exampleWordIds` when the word is in `vocabulary.ts`, inline `examples` when not.
- A level only appears in the app when it is in `KANJI_LEVELS_AVAILABLE`, at the end of the file.

**`mockExams.ts`**: exams → sections → questions. Prompt, options and explanation are `{ 'pt-BR', en }`; an option
that is Japanese uses `sameInEveryLocale('は')`.
- Question ids (`n5-q1`) are stable, because saved attempts refer to them. Never renumber or reuse one.
- Four options, exactly one defensible answer. Wrong options should be plausible mistakes for that level,
  and the explanation says why the answer is right.
- Write the questions. The exams are inspired by the JLPT format and say they are not official: do not copy
  real JLPT questions.
- A new exam's `/simulados/<slug>` goes in `public/sitemap.xml`, which is what gets it prerendered. If the number of
  questions changes, the exam's `description` states it in both languages.

**`kanaWords.ts`**: hiragana words for the word-builder mode; `kanaIds` spell the word in order.

**`open/jlpt/<level>/{words,kanji}.json`**: generated, never edited by hand, and CC BY-SA 4.0 (decision D10).
`scripts/src/jlpt-data/build.ts` builds them from the open lists in `scripts/sources` and the pt-BR meanings in
`scripts/src/jlpt-data/glosses/`; edit those and run `node scripts/src/jlpt-data/build.ts`.
- A gloss line is `id | kana | pt-BR | English`; the English is optional and replaces Waller's when his is wrong.
- Which spelling a word shows (kanji or kana) is decided in `spelling.ts`: a word JMdict marks "usually kana" is
  shown in kana, an old or irregular spelling becomes JMdict's, at every level, and the lists there cover the rest.
  `--check` fails if two words of a level look the same or one word has different okurigana on two levels.
  `--spellings` lists every change from Waller's spelling.
- The sources are refreshed once a month, as the EDRDG licence asks: the steps are in `scripts/sources/README.md`
  ("Monthly update").

The pt-BR text is the source, written for Brazilian beginners. The English is written for an English speaker
learning Japanese, not translated word for word.

## Check

Both run from the repo root, with no install:

```bash
node .claude/skills/learning-content/scripts/validate-content.mjs
node artifacts/koto/scripts/count-missing-translations.mjs
node scripts/src/jlpt-data/build.ts --check
```

The first checks ids, links between files, category labels and answer keys; a warning is a kanji link worth
adding. The second finds empty English. The third fails when a JLPT word has no pt-BR meaning or the generated
files are not what the generator writes. Then run the app's `build`, which checks the types.

No script can judge the Japanese. When a reading, a meaning or a JLPT level is not certain, say which item in
the report instead of shipping it as settled.
