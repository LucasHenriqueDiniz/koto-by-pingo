---
status: proposed
epic: koto-learning-path
---

# A learning path from zero to N1

Koto has good drills and no path. Someone who opens it knowing nothing gets a grid of tools (kana, kanji, vocabulary,
mock exams) and has to guess where to start. Someone who knows kana has 45 words to learn. Someone aiming at N3 finds nothing
past N4. The owner asked for the app to serve all three, "desde o cara que não sabe nada" up to N1. This pitch adds one ordered
path, the data for N5 to N1, and a placement test. The sources and their licences are in [[research]]:
`docs/research/2026-12-13-open-japanese-data/research.md`.

## The problem, and who has it

| who | what they need | what Koto has today |
|---|---|---|
| **knows nothing** | to be told what to do first: hiragana in small groups, with a way to remember each one, then the marks, the combinations, the small っ and the long vowels, then katakana; then a first sentence | the kana tools, all 104 characters at once, no order and no explanation of ゛, ゃ, っ or long vowels |
| **knows the basics** | daily review of what they learned, a steady flow of new words, the particles explained | 45 words, no spaced repetition, no grammar |
| **wants to climb N5 → N1** | per level: the words, the kanji and the grammar, a review that brings back what is about to be forgotten, and a mock exam to know when to move up | N5 and N4 kanji (145), two 16-question minis, nothing past N4 |

## The solution, and the shape it implies

**One path, seven levels**, at `/trilha`. Each level is a list of steps; a step is done when the learner shows it, not when
they click through it.

| level | content | a step is done when |
|---|---|---|
| **0 · Kana** | hiragana in six groups, ゛ and ゜, combinations (きゃ), small っ and long vowels, katakana in four groups, katakana for foreign sounds and ー. Each kana has an original pt-BR mnemonic, the stroke animation and an example word | every kana of the step is *mastered* (the existing criterion: ≥ 5 attempts, ≥ 85%), or the step's quiz is ≥ 80% |
| **1 · First sentences** | greetings and first words, X は Y です, questions with か, これ/それ/あれ, の, も, を, に/へ, で, と, が | the lesson's quiz is ≥ 80% |
| **N5, N4, N3, N2, N1** | the level's words and kanji (generated from open data, section "Data"), its grammar points, spaced review, the level's mock exam | words and kanji: a share of the level in long-term review; grammar: each quiz ≥ 80%; exam: ≥ 60% |

A **placement test** (`/trilha/nivelamento`) asks a few questions per level and stops at the first level the learner fails.
Everything before it is marked as tested out, so whoever knows kana starts at level 1, and whoever knows N5 starts at N4.

**Spaced review** is a Leitner scheduler over words and kanji (intervals 1, 3, 7, 16, 35 and 90 days; a miss sends the card
back to the first box). It is pure functions plus one storage key, so it can be tested without a browser.

**Lessons are original pt-BR text.** Short explanations, then examples, then a quiz. Every example is written in kana with spaces
between phrases at level 1 (as Japanese children's books do), and in normal script from N5 on. The English interface shows the
path and the drills, with a note that lesson text is Portuguese for now (decision D11).

### Data

Words and kanji for N5 to N1 come from Jonathan Waller's lists, through `yomitan-jlpt-vocab` (which links every word to
JMdict), and kanji readings and stroke counts from KANJIDIC2 (decision D10). A script in `scripts/` turns the source files into
one JSON file per level and kind, plus a pt-BR gloss file per level written for Koto. The JSON goes in
`artifacts/koto/src/data/open/`, under its own `LICENSE.md` (CC BY-SA 4.0), and the app imports each level on demand, so the
first load does not grow.

```
scripts/src/jlpt-data/
├── build.ts              sources + glosses → src/data/open/jlpt/<level>/{vocab,kanji}.json
├── romaji.ts             kana → Hepburn romaji, long vowels spelled out (the app's convention)
└── glosses/<level>.tsv   jmdict_seq → pt-BR meaning, written for Koto (CC BY-SA 4.0 with the data)
scripts/sources/          the source files, with their licences, as downloaded
artifacts/koto/src/
├── data/open/            generated, CC BY-SA 4.0, nothing hand-written
│   ├── LICENSE.md
│   └── jlpt/<level>/{vocab,kanji}.json
├── data/path/            the path: levels, steps, lessons, quizzes (original, repo licence)
├── services/progress/    + path progress and the review scheduler
└── pages/                PathPage, PathStepPage, PathLevelPage, PlacementPage, CreditsPage
```

## Interfaces and APIs it touches

| what | change |
|---|---|
| `App.tsx` | routes `/trilha`, `/trilha/:level`, `/trilha/:level/:step`, `/trilha/nivelamento`, `/creditos` |
| `DesktopSidebar.tsx`, `MobileBottomNav.tsx` | a "Trilha" entry after Início. The bottom nav keeps five tabs: Trilha takes the Kana tab, because level 0 of the path is kana and the kana tools stay one tap away from it |
| `strings/pt-BR/path.ts`, `strings/en/path.ts` | new namespace |
| `services/progress/progress.local.ts` | `getPathProgress`, `recordPathQuiz`, review-card functions; new keys `path_progress` and `review_cards` |
| `docs/claude/storage-keys.md` | the two keys |
| `components/kana/modes/*` | reused as they are, fed the step's kana |
| `public/sitemap.xml` | `/trilha`, `/trilha/<level>`, `/creditos` |
| `cloudflare/` | **untouched**. Path progress and review cards stay on the device (Out) |

## Scope

**In**
- The path page and levels 0 and 1, with their lessons, mnemonics and quizzes.
- The data pipeline and the N5 and N4 word and kanji lists, with pt-BR glosses and the credits screen.
- Spaced review per level, and the level page that runs it.
- The placement test.
- N5 and N4 grammar points.
- Then N3, N2 and N1, level by level, in the same shape.

**Out**
- Syncing path progress and review cards to the account. Two-way sync is a decision the owner has not made (it is on his list);
  until then they stay in `localStorage`, like everything else that works without an account.
- Rewriting `kanji.ts` from the sources. The kanji trainer keeps its 145 kanji until slice 13 unifies them, keeping their ids.
- Audio recordings. The app keeps the device's speech engine.
- Translating lesson text into English (D11).
- Anything about ads, purchases, sign-in, the app's name or its package.

## Questions to answer before it is buildable

| # | question | answer |
|---|---|---|
| 1 | Which lists can a proprietary app ship? | answered in the research: Waller (CC BY) via yomitan-jlpt-vocab (CC BY-SA 4.0), KANJIDIC2 (CC BY-SA 4.0), in separate files with a credits screen |
| 2 | Where does pt-BR come from? | written for Koto; no open source has usable Portuguese word glosses (research, section 7) |
| 3 | Do the levels fit the bundle? | N1 alone is 3,427 words. One JSON per level and kind, imported on demand: Vite emits a chunk per file, and the Android shell bundles them all offline |
| 4 | Is the step criterion reachable? | a kana step of 10 kana needs ≥ 50 answers at ≥ 85%: about five minutes of multiple choice. Checked in the browser on slice 1 |
| 5 | Should progress sync? | not now (Out). The owner decides two-way sync |

## How it gets tested, and what success looks like

- `pnpm run build` passes (typecheck, build, prerender).
- `node .claude/skills/learning-content/scripts/validate-content.mjs` passes, extended to the path: every step's kana ids
  exist, every quiz has one answer in range, every lesson id is unique.
- `node scripts/...` checks for the generator: the romaji of a fixed list of words, the counts per level against the source
  files, no word without a pt-BR gloss.
- In the browser, for each slice: the path from an empty `localStorage`, a step completed by practice, a lesson quiz passed and
  failed, the placement test landing at level 1 for someone who knows kana, a review session that moves cards between boxes.

**Success** is measured by the owner on the live site and in the app, not by the suite: a new visitor who opens `/trilha`
knows what to do next on every screen, and someone who stops for three days finds a review waiting.
