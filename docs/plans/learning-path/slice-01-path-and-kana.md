---
status: planned
---

# Slice 1 — The path, and level 0: kana from zero

**Delivers**
- `/trilha`, the path page: seven levels (0, 1, N5 to N1) as cards, each with its steps, the next step highlighted, and progress
  per level. Levels without content yet say what they will hold and link to the tools that exist (kanji, vocabulary, exams).
- Level 0, thirteen steps:
  1. how Japanese is written (three scripts, why kana first) — read and quiz;
  2. to 6. hiragana in five groups (あ–こ, さ–と, な–ほ, ま–よ, ら–ん);
  7. ゛ and ゜ (が to ぽ);
  8. combinations (きゃ to ぴょ);
  9. small っ and long vowels — read and quiz;
  10. to 12. katakana in three groups (ア–ト, ナ–ン, marks and combinations);
  13. katakana for foreign sounds and ー — read and quiz.
- `/trilha/:level/:step`: the step page. A kana step shows each kana with an original pt-BR mnemonic, its stroke animation
  (the existing `KanaStrokeViewer`) and the example word, then a practice block that runs the existing kana modes (multiple
  choice, typing, listening) on the step's kana only. A lesson step shows its text, examples and a quiz.
- Progress: a kana step is done when each of its kana is *mastered* (the existing criterion, `getMasteredKana`); a lesson step
  when its quiz reaches 80%. The quiz's best score goes to a new key, `koto:path_progress`.
- "Trilha" in the sidebar after Início, and in the bottom nav in place of Kana.
- `/trilha` in the sitemap.

**Needs** nothing.

**Tests**
- `pnpm run build` exits 0.
- `node .claude/skills/learning-content/scripts/validate-content.mjs` exits 0, extended to check that every kana id in the path
  exists in `kana.ts`, every mnemonic's kana exists, every quiz answer is in range and every step id is unique.
- In the browser, from an empty `localStorage`: `/trilha` shows step 0.1 as next; passing its quiz marks it done and moves the
  highlight; practising step 0.2 until each kana is mastered marks it done; a reload keeps both.

**Done when** both checks exit 0 and the browser walk above passes.
