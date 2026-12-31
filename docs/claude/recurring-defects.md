# Recurring defects

Causes that have already broken this project twice or more. Read it before planning a code change, and hand the lines that touch the task to whoever
writes or reviews it. A defect that shows up for the second time goes here; if a test can catch it, write the test and point to it. Checked on 2026-12-30.

A path with no root is under `artifacts/koto/src/`.

1. **Two options of a question, or two items of a round, read or sound the same (or the round has a single pair), and a right answer is recorded as wrong.**
   - Avoid: pick with `pickDistinct` (`utils/rounds.ts`), comparing what is shown or heard (romaji, sound, text), in `romajiOptions` and `listeningOptions` (`utils/kana.ts`), `optionsFor` (`utils/words.ts`) and `components/kana/modes/MatchingPairsMode.tsx`.
   - Test: `utils/kana.test.ts`, `utils/words.test.ts`, `components/kana/modes/MatchingPairsMode.test.ts`; for the options written by hand, `data/questions.test.ts` (lessons and mock exams) and `data/path/placement.test.ts`.
   - Happened in: `89d0ef8`, `4741ece`, `33cd86f`, `d30a995`.
2. **The same event is saved or sent twice with no stable identity (a random id, or an effect cleaned up on every answer), and the history or a count doubles.**
   - Avoid: save a session once per module and start in `hooks/useKanaQueue.ts` (`saveSession`, in `services/progress/progress.local.ts`); use ids that are stable per user and record in `cloudflare/api/handlers/progress.ts` (`stableIds`, in `cloudflare/api/ids.ts`) and `run.id` in `hooks/useExamRun.ts`; keep the merge in `services/progress/progress.merge.ts` safe to run twice.
   - Test: `services/progress/progress.test.ts`, `services/progress/progress.remote.test.ts`, `hooks/useKanaQueue.test.ts`, `hooks/useExamRun.test.ts`.
   - Happened in: `30f6584`, `c67f429`, `83732ef`, `e2e68b2`.
3. **A listen button or a listening round does not check for a Japanese voice before it plays or records the answer: with no audio it stays silent, or records a guess.**
   - Avoid: ask `speech.isAvailable()` (`adapters/web/speech.ts`) before playing, and before recording in `components/kana/modes/ListeningMode.tsx`; use the one notice of `useSpeak`, and record no attempt without a voice.
   - Test: `adapters/web/speech.test.ts`.
   - Happened in: `bdc53b9`, `4ad1cf8`, `33cd86f`.
4. **The first answer is not locked, and a second tap, click or tab changes it or records it again.**
   - Avoid: disable the options once there is an answer (`answered`, in `components/practice/ChoiceList.tsx`); keep `if (selected) return` in `MultipleChoiceMode.tsx` and `if (now.answers[now.position]) return` in `hooks/useExamRun.ts`; put every button of a drill in `AnswerBar` (`components/practice/AnswerBar.tsx`), which drops the second half of a double tap with `holdSecondTap` (`utils/taps.ts`), wherever it lands: without it, it passed over the answer, graded a card not yet read, skipped a question of a mock exam and left the placement test by the tabs; call the same where an answer opens another screen (`pages/PlacementPage.tsx`); it lets quick taps on the same button through, so give a `key` to a button that stays in place and starts to mean something else (the last card, "finish", the next character to trace); on the matching boards ask `judgePair` (`components/practice/pairs.ts`), which counts no tap while a miss is on the screen.
   - Test: `hooks/useExamRun.test.ts` (the first answer across tabs), `components/practice/ChoiceList.test.ts`, `components/practice/choiceKeys.test.ts` (a key held down), `components/practice/pairs.test.ts`, `utils/taps.test.ts`; on the screens themselves, `checkSecondTaps` in `artifacts/koto/scripts/drill-checks.mjs`, which `android-smoke.mjs` runs.
   - Happened in: `0cb2b12`, `83732ef`, `efabe4b`.
5. **A grid or flex item with no limit on its minimum width grows to its content (a table, a Japanese quote, a long text) and pushes the page sideways on a phone.**
   - Avoid: put `minmax(0, 1fr)` or `min-width: 0` on every grid and flex item that holds a table or a long text (the pattern is in `index.css`), and check `scrollWidth <= clientWidth` at 360px.
   - Test: `artifacts/koto/scripts/android-smoke.mjs` (a lesson does not scroll sideways).
   - Happened in: `192e9cf`, `383f595`, `830177c`, `36acb75`.
6. **Fixed columns squeeze the text, or a Japanese word does not wrap as a word: words are cut in half, or the letters get too small to read.**
   - Avoid: use `word-break: keep-all` with `overflow-wrap` for Japanese (`index.css`, `components/path/StepTitle.tsx`) and a minimum column width in `components/practice/ChoiceList.tsx` and in the media queries of `index.css`; never two narrow columns for Japanese.
   - Test: `checkWords` in `artifacts/koto/scripts/drill-checks.mjs`, which `android-smoke.mjs` runs at 360, 1100 and 1280px: every lesson, the main pages and the answers of the vocabulary drills and of the N2 review. Only a browser breaks lines, so `pnpm run test` does not see it. The other drills, the guides and the mock exam's questions are not in it.
   - Happened in: `830177c`, `36acb75`, `51ae383`.
7. **Public routes are kept in a second list beside the sitemap, `_redirects` and the prerender, and the lists drift apart: a wrong slug answers 200, or a guide goes stale.**
   - Avoid: derive the lists from `artifacts/koto/public/sitemap.xml` and `artifacts/koto/scripts/browser-routes.mjs`, let `artifacts/koto/scripts/prerender.mjs` fail on `notFound` or a wrong origin, and use `usePageSEO`.
   - Test: `routes.test.ts` and `artifacts/koto/scripts/render-routes.mjs` (a page that renders `notFound` fails).
   - Happened in: `5a4ac9c`, `cfbc680`, `963d1a0`, `274587e`, `6246163`.
8. **The Android banner or the consent form depends on something other than "outside a drill, with an ad loaded": it keeps an empty strip, shows up in a drill or covers a button.**
   - Avoid: derive the banner from `claims` (outside a drill) and `ready`/`failed` in `adapters/android/ads.tsx` and `adapters/android/banner.ts`; make the consent form wait for `createTurn` (`adapters/android/turn.ts`) outside a drill. `banner.ts` holds the strip's place on the first try, and has to give it back when the ad fails.
   - Test: `adapters/android/banner.test.ts`, `adapters/android/turn.test.ts`, `artifacts/koto/scripts/android-ads.mjs`.
   - Happened in: `f0bea40`, `3d9e2b1`, `be2392f`, `e44a9b7`, `33b511a`.
9. **Data written by an earlier version, without a newer field (the mode, an empty `selectedOptionId`, an old reset), is read or validated as if the field were required, and the sync breaks or the data means something else.**
   - Avoid: accept a new field as optional in `cloudflare/api/schemas.ts` and normalize on read (`services/progress/history.ts`, and `services/exams/examRun.ts`, which has a fallback for an attempt with no mode); test with data in the old format, such as `test/progress-2026-12.json`.
   - Test: `services/exams/examRun.test.ts` (attempts with no mode, from June 2026), `services/progress/progress.test.ts` (the earlier version, an old tab, a reset), `services/progress/progress.merge.test.ts`.
   - Happened in: `68e673c`, `3a5bd93`, `6eaba6c`.
10. **A new audio request cancels the one before it while that one is still starting, or hears the late callbacks of the cancelled one, and the engine and the play button lock up.**
    - Avoid: go one at a time in `adapters/web/speech.ts`: wait for the previous one to settle (`SETTLE_MS`, `GIVE_UP_MS`), drop the one that was waiting when a newer one arrives, and ignore `onend`/`onerror` from anything that is no longer `playing`.
    - Test: `adapters/web/speech.test.ts`.
    - Happened in: `8ce0b64`, `33cd86f`, `3b639a0`.
