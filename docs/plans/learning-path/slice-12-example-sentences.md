---
status: planned
---

# Slice 12 — Example sentences from Tatoeba

**Delivers** up to one example sentence per N5 and N4 word, from Tatoeba (CC BY 2.0 FR), with its Portuguese translation where
Tatoeba has one and English otherwise, each sentence linked to its Tatoeba page and credited on `/creditos`. Sentences are picked
by the generator (shortest sentence containing the word, all its kanji at or below the level) and then read by a person before
they ship.

**Needs** slice 3.

**Tests** the generator check (every sentence id resolves, every sentence contains its word) and the build.
