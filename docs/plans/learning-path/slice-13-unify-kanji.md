---
status: planned
---

# Slice 13 — One kanji source

**Delivers** `kanji.ts` generated from the same sources as the level data, keeping every existing `kj-NNN` id and its curated
meaning, so saved progress keeps pointing at the same kanji. The kanji trainer then offers N3 to N1, loading those levels on
demand. Kanji whose level differs between `kanji.ts` and Waller's list move to Waller's level, and the PR lists them.

**Needs** slices 3 and 8 to 10.

**Tests** every id in a saved progress fixture still resolves; the build; a browser walk of the kanji trainer on N3.
