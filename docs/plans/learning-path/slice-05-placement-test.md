---
status: planned
---

# Slice 5 — Placement test

**Delivers** `/trilha/nivelamento`: a test in blocks, easiest first. Block 0, hiragana and katakana recognition (8 questions);
block 1, particles and first sentences (6); then N5, N4, N3, N2 and N1 blocks of 8 questions drawn from the level data (meaning
of a word, reading of a kanji). It stops at the first block under 75%. The result names the level to start at and, on
confirmation, marks every earlier step as *tested out* in `koto:path_progress`. The path shows a banner offering the test to a
visitor with no progress.

**Needs** slices 1 to 3 (it draws from the kana, the level 1 quizzes and the level data).

**Tests**
- `pnpm run build` exits 0.
- In the browser: answering block 0 right and block 1 wrong lands on level 1 and marks level 0 tested out; answering everything
  wrong lands on level 0 and marks nothing.
