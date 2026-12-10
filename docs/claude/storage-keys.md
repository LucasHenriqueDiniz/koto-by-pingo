## localStorage keys (all prefixed `koto:`)

| Key | Content |
|-----|---------|
| `koto:kana_progress` | `{ attempts: KanaAttemptRecord[], lastUpdated }` |
| `koto:vocab_progress` | `{ attempts: VocabAttemptRecord[], lastUpdated }` (aggregate) |
| `koto:word_progress` | `Record<wordId, WordProgressRecord>` (per-word granularity) |
| `koto:exam_attempts` | `ExamAttemptRecord[]` |
| `koto:sessions` | `StudySessionRecord[]` |
| `koto:vocab_mode` | `VocabularyTrainingMode` (saved preference) |
| `koto:vocab_hint` | `boolean` (show the translation as a hint) |
| `koto:kana_type` | `KanaType` (preferred script: hiragana/katakana/mixed) |
| `koto:kana_romaji_hint` | `boolean` (show the romaji as a hint) |
| `koto:kana_group_prefs` | `Record<KanaGroup, boolean>` (enabled groups: basic/dakuten/handakuten/yoon) |
| `koto:kana_only_weak` | `boolean` (the troublesome-only filter) |
| `koto:kana_train_mode` | `KanaTrainingMode` (default / last-used training mode) |
| `koto:tracing_practice` | `Record<kanaId, number>` (how many times "mark as practised" was hit in TracingMode) |
| `koto:remote_sync` | `boolean` (local progress has already been synced to the account through D1) |
| `koto:app_settings` | `AppSettings` (`settings.local.ts`): theme, sounds, romaji, daily goal, sidebar collapse, and `language` (`'auto' \| 'pt-BR' \| 'en'`, default `'auto'`) |
