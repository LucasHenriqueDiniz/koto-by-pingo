---
status: planned
---

# Slice 2 — Level 1: first words and the basic particles

**Delivers** eleven lesson steps, each a short original explanation in pt-BR, examples in kana with spaces between phrases,
and a quiz of five to eight questions:

1. greetings and first words (おはよう, ありがとう, すみません, はい / いいえ);
2. X は Y です — the topic and the noun sentence;
3. questions with か, and saying no (じゃないです);
4. これ / それ / あれ / どれ, この / その / あの, ここ / そこ / あそこ;
5. の — linking nouns;
6. も — "also";
7. verbs in ます form and を;
8. に and へ — destination and time;
9. で — where an action happens, and by what means;
10. と — "and" between nouns, "with" someone;
11. が — the subject, あります / います, すき.

Each lesson links to the Cure Dolly transcript as optional deeper study (external link; nothing copied).

**Needs** slice 1 (the path and the lesson step page).

**Tests**
- `pnpm run build` and the content check exit 0.
- Every Japanese example and quiz answer was read twice against the explanation it illustrates; doubtful items are listed in
  the PR instead of shipped.
- In the browser: a lesson quiz at 100% marks the step done; one at 60% does not, and says which answers were wrong.

**Done when** the checks exit 0 and the browser walk passes.
