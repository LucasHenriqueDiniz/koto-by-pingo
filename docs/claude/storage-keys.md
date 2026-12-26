# localStorage keys (all prefixed `koto:`)

`resetAllProgress()` clears every `koto:` key, preferences included.

**Progress** (`services/progress/progress.local.ts`, written through `progress.storage.ts`)

| Key | Content |
|-----|---------|
| `kana_progress` | `{ attempts: KanaAttemptRecord[], lastUpdated, archive? }`: the latest 5,000 attempts, and the totals of the older ones (below) |
| `kanji_progress` | `KanjiProgress`, same shape |
| `vocab_progress` | `{ attempts: VocabAttemptRecord[], lastUpdated, archive? }` (aggregate), same shape |
| `word_progress` | `Record<wordId, WordProgressRecord>` (per word) |
| `exam_attempts` | `ExamAttemptRecord[]`. `mode` (`'timed' \| 'practice'`) is missing in the attempts from before it existed (December 2026). `totalQuestions` is what the score is over: every question when timed, the answered ones in a practice and in the attempts with no mode (those of June 2026 counted every question). Read a score through `scoreAttempt`, and the questions answered through `countAnswered` |
| `exams_in_progress` | `Record<examId, ExamInProgress>`: the mock exams left halfway, one run each: `{ id, mode, savedAt, seconds, position, answers }`, with `position` and the keys of `answers` as `<section id>/<question id>`. The attempt it becomes keeps its `id`, so an exam finished in two tabs is one attempt. Stored on every answer and change of question, and `seconds` when the page goes away. It goes when the result is stored in `exam_attempts`, or when a new start of the same exam has its first answer. Read and written by `services/exams/inProgress.local.ts` only. Not synced to the account |
| `sessions` | `StudySessionRecord[]`, the latest 2,000. One row per session, told apart by `module` + `startedAt`: a drill writes its row again on every answer |
| `study_days` | `Record<YYYY-MM-DD, number>`, local days: answers of the lesson quizzes and the JLPT lists, which keep no dated answer. Read it through `getStudyDays()`, which adds the attempts and the mock exams by their own dates; the streak, the week and the calendar come from there |
| `tracing_practice` | `Record<kanaId, number>`: times "mark as practised" was hit, and times the kana was written on the notebook's board |
| `kana_handwriting` | `Record<kanaId, string[]>`: the learner's own last writing of a kana, an SVG path per stroke on KanjiVG's 109 × 109 square. Decoration of the kana tables: no metric reads it. Read and written by `services/progress/handwriting.local.ts` only. Not synced to the account |
| `remote_sync` | the id of the user whose account this browser last sent a copy to. `true` in browsers that sent one before December 2026: nobody knows to which account |
| `review_cards` | `Record<cardId, ReviewCard>`: spaced review of the JLPT lists (`services/review/`). Ids are `w:<level>:<word id>` (a few JMdict entries are on two levels) and `k:<kanji>`; a card is `{ box, due, seen, lapses }`, `due` a local `YYYY-MM-DD`. Not synced to the account |
| `lesson_review` | `LessonReviews`: `{ cards: Record<stepId, ReviewCard>, day?: { date, answered, skipped } }`, the lessons of the path that come back days later (`services/review/lessons.ts`), and what was done with today's letter. A passed lesson with no card gets one the next time the home is opened, at most three due on a day. Not synced to the account, as `path_progress` |
| `path_progress` | `Record<stepId, PathStepRecord>`: best quiz score, first completion and tested-out flag per step of the path (`/trilha`). Kana steps store nothing here unless tested out; their state comes from `kana_progress`. Not synced to the account |

Writing progress:

- `saveProgress` (or `addAttempt` for the three histories), never `storageSet`: when the browser has no
  room it shrinks the history and tries again, and if that fails the app warns the learner, once per visit.
- **`archive`** is `{ items: Record<id, [answered, right, skipped]>, days: Record<YYYY-MM-DD, attempts> }`.
  Read the history through `tallyItems` and `attemptDays` (`history.ts`), which count both parts; a loop
  over `attempts` alone misses the older ones. An archived attempt no longer goes to the account.
- A tab may still be open on the previous version, which reads an object, changes the part it knows and
  writes it all back. So a format change adds an optional field, never replaces a shape, and what leaves
  one part of an object enters the other in the same write.

**Settings** (`services/settings/settings.local.ts`)

| Key | Content |
|-----|---------|
| `app_settings` | `AppSettings`: theme, sounds, `voice` (who reads Japanese aloud: an id of `data/voices.ts`, or `'device'`; `null`, or an id no longer offered, is the first voice; read it through `services/voice/voiceChoice.ts`), romaji, daily goal, `autoCollapseSidebarInTraining` (kept in the format, unused since the side menu went away), `language` (`'auto' \| 'pt-BR' \| 'en'`), and the daily reminder: `dailyReminders` (on or off) and `dailyReminderTime` (`{ hour, minute }`, 19:00 until chosen). The default language is `'pt-BR'`, never `'auto'`: a crawler with an English device has to get the pt-BR page it indexes. The reminder is only offered in the Android app, and what is saved here is the wish: the alarm itself lives in Android, so `resetAllProgress()` callers cancel it too (`hooks/useStudyProgress.ts`). Android only, too: `adsAgeGroup` (`'under-18' \| 'adult' \| null`), the answer to the one age question, which only picks whether ads are personalised, and `adsAgeAsked`, so the question is put once |

**The account's ads** (`services/plan/plan.local.ts`)

| Key | Content |
|-----|---------|
| `ad_free` | `{ until, account }`, an ISO 8601 date and the id of the account it belongs to: until then this browser asks for no ad, because the account signed in here has none. Read by the script before the AdSense tag in `index.html` too. Goes when the person signs out or changes account. Never written while `VITE_PINGO_ACCOUNT_API_URL` is not set (`docs/deploy.md`) |

**UI preferences** (`useLocalStorage`)

| Key | Content |
|-----|---------|
| `kana_type` | `KanaType`: hiragana / katakana / mixed |
| `kana_group_prefs` | `Record<KanaGroup, boolean>`: enabled groups |
| `kana_only_weak` | `boolean`: troublesome-only filter |
| `kana_train_mode` | `KanaTrainingMode` |
| `kana_romaji_hint` | `boolean` |
| `kanji_level` | `KanjiJlptLevel` |
| `kanji_only_weak` | `boolean` |
| `kanji_train_mode` | `KanjiTrainingMode` |
| `path_pingo` | where Pingo was last seen on the path: `"<level>/<step>"`, `"<level>/gate"` or `"<level>/"` (`components/path/usePingoWalk.ts`). Decoration: he walks from there to the learner's step |
| `scene_still` | `boolean`: the pause button of the scenes; `html[data-still]` while it is on, set by `index.html` before the first paint |
| `vocab_mode` | `VocabularyTrainingMode` |
| `vocab_hint` | `boolean`: show the translation as a hint |
