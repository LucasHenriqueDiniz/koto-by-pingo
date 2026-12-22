# localStorage keys (all prefixed `koto:`)

`resetAllProgress()` clears every `koto:` key, preferences included.

**Progress** (`services/progress/progress.local.ts`)

| Key | Content |
|-----|---------|
| `kana_progress` | `{ attempts: KanaAttemptRecord[], lastUpdated }` |
| `kanji_progress` | `KanjiProgress`, same shape |
| `vocab_progress` | `{ attempts: VocabAttemptRecord[], lastUpdated }` (aggregate) |
| `word_progress` | `Record<wordId, WordProgressRecord>` (per word) |
| `exam_attempts` | `ExamAttemptRecord[]` |
| `sessions` | `StudySessionRecord[]`. One row per session, told apart by `module` + `startedAt`: a drill writes its row again on every answer |
| `tracing_practice` | `Record<kanaId, number>`: times "mark as practised" was hit |
| `remote_sync` | `boolean`: local progress was already pushed to the account |
| `review_cards` | `Record<cardId, ReviewCard>`: spaced review of the JLPT lists (`services/review/`). Ids are `w:<level>:<word id>` (a few JMdict entries are on two levels) and `k:<kanji>`; a card is `{ box, due, seen, lapses }`, `due` a local `YYYY-MM-DD`. Not synced to the account |
| `path_progress` | `Record<stepId, PathStepRecord>`: best quiz score, first completion and tested-out flag per step of the path (`/trilha`). Kana steps store nothing here unless tested out; their state comes from `kana_progress`. Not synced to the account |

**Settings** (`services/settings/settings.local.ts`)

| Key | Content |
|-----|---------|
| `app_settings` | `AppSettings`: theme, sounds, romaji, daily goal, sidebar collapse, `language` (`'auto' \| 'pt-BR' \| 'en'`), and the daily reminder: `dailyReminders` (on or off) and `dailyReminderTime` (`{ hour, minute }`, 19:00 until chosen). The default language is `'pt-BR'`, never `'auto'`: a crawler with an English device has to get the pt-BR page it indexes. The reminder is only offered in the Android app, and what is saved here is the wish: the alarm itself lives in Android, so `resetAllProgress()` callers cancel it too (`hooks/useStudyProgress.ts`). Android only, too: `adsAgeGroup` (`'under-18' \| 'adult' \| null`), the answer to the one age question, which only picks whether ads are personalised, and `adsAgeAsked`, so the question is put once |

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
| `vocab_mode` | `VocabularyTrainingMode` |
| `vocab_hint` | `boolean`: show the translation as a hint |
| `sidebar_collapsed` | `boolean` |
