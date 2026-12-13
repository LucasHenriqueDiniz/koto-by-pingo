---
status: planned
---

# Slice 10 — N1: data and grammar

**Delivers** N1 words (3,427) and kanji (1,232), `glosses/n1.tsv`, the N1 level page and review, N1 grammar points. N1 is the
largest chunk (about 400 KB of JSON before compression); check its size in the build output and split it in two if it passes
500 KB.

**Needs** slice 9.

**Tests** as slice 8, plus the chunk size.
