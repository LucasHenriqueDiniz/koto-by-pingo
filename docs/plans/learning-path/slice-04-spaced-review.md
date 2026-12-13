---
status: planned
---

# Slice 4 — Spaced review per level

**Delivers**
- `services/review/leitner.ts`: pure functions. Boxes 0 to 6 with intervals 0, 1, 3, 7, 16, 35 and 90 days; a right answer
  moves a card up one box, a wrong one back to box 1; `dueCards(cards, now)`.
- `koto:review_cards`: `Record<cardId, { box, due, seen, lapses }>`, through `progress.local.ts`; card ids are
  `w:<jmdict_seq>` and `k:<kanji>`.
- On the level page: "Aprender novas" (a batch of 10 cards not yet seen, shown then asked) and "Revisar" (the cards due today),
  as a meaning quiz with four options and the reading shown after the answer.
- On `/trilha`: the number of cards due today, on the level card and in the header.
- Words and kanji count as *learned* for the path at box ≥ 3 (one week).

**Needs** slice 3.

**Tests**
- A node check of the scheduler: a fixed sequence of answers and dates gives the expected boxes and due dates.
- In the browser: learning 10 N5 words puts them in box 1, due tomorrow; changing the clock a day forward shows them due.
