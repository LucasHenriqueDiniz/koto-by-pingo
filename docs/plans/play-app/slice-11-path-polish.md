---
status: todo
due_date: 2026-12-30
---

# Slice 11 — Polish of the learning path (`/trilha`)

![On the left, the quiz of a step: the answer bar and the tab bar cover the last option. On the right, a step that opens on the footer](captures/2026-12-19-path.jpg)

Asked for by the owner and measured in the screen audit of 2026-12-19. Paths are under `artifacts/koto/src/`. For the app and the site.

**Delivers**, in order
1. **The quiz of a step in focus mode**, as every other drill: `{ focus: true }` in `components/path/LessonQuiz.tsx:47` and `components/path/KanaStepContent.tsx:100`. Today the tab bar stays, and the answer bar covers the last options.
2. **The path shows where you are.** All 100 steps are always open, about 20 phone screens (`pages/PathPage.tsx:161`). Finished levels fold, the current one is open, and the page starts at the current step.
3. **The overall progress on phones** (`PathPage.tsx:131` hides it), and "Continue aqui" instead of "Comece aqui" once there is progress (`:207`).
4. **The step page in the same frame as the others:** their header, and on a desktop the width and the side column they have (`pages/PathStepPage.tsx:62`).
5. **One ending, not two.** The "done" panel repeats the quiz result, and leaves the next step's button below the fold (`PathStepPage.tsx:126`). The kana count stays in sight during practice (`:76`).
6. **The placement test:** header and body lined up on a desktop (`pages/PlacementPage.tsx:297`), and the confirm button in reach on a phone (`:241`).
7. **Small things found beside it:** りゃ spilling out of its tile (`components/kana/modes/WordBuilderMode.tsx:158`); the exam text that promises a time bar phones do not show (`strings/pt-BR/exams.ts:72`); "Clique" on a touch screen (`strings/pt-BR/kana.ts:68,88`, `kanji.ts:112,129`, `vocabulary.ts:120,140`); on a Galaxy J6 on 2026-12-19, the band kept for the ad stayed empty for over a minute above the tab bar, with no ad (test build of 17/12; the reason was not looked for).

**Tests**
- The app's `build` passes. `/trilha#…` still scrolls to its level.
- Seen on the phone with the `screens` skill, and at 1440x900 in the browser: the path with no progress, in the middle and finished; a kana step and a lesson step from start to end; the placement test to its result.

**Done when** the list is done or crossed out with a reason, with before and after in the PR.
