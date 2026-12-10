## Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite + TypeScript |
| Routing | **Wouter** (not React Router) |
| Styling | Tailwind CSS |
| Animation | framer-motion |
| Icons | **Material Symbols Outlined** (through `<MaterialIcon name="..." />` in `components/ui/MaterialIcon.tsx`) — lucide-react was removed |
| Base UI | Shadcn/UI (components in `src/components/ui/`) |
| Server state | @tanstack/react-query (client-side only, no real fetches) |
| Audio | The browser's native Web Speech API |

---

## Folder structure

```
artifacts/koto/src/
├── App.tsx                      ← main routing (Wouter); takes ssrPath when prerendered
├── main.tsx                     ← entry point (createRoot, no hydration)
├── entry-server.tsx             ← render(path, locale = 'pt-BR') for the build-time prerender (scripts/prerender.mjs)
├── strings/                     ← interface catalogues: pt-BR/ is the source, en/ is typed against it (README.md inside)
│   └── locale.ts                ← Locale, pickLocale (preference + device), LocalizedText, meaningIn
│
├── components/
│   ├── brand/                   ← Logo, BrandMark, PingoMascot (5 SVG variants)
│   ├── kana/
│   │   ├── KanaInput.tsx / KanaStats.tsx        ← romaji input + session statistics panel
│   │   ├── KanaCharacterCard.tsx                ← display card for one kana (sm/md/lg, optional romaji)
│   │   ├── KanaModeSelector.tsx                 ← selection grid for the 7 KanaTrainingMode + KANA_MODE_LABELS
│   │   ├── KanaGroupFilter.tsx                  ← script + group filter (KANA_GROUP_LABELS) + troublesome-only
│   │   ├── KanaSubNav.tsx                       ← sub-navigation across the 6 /kana/* pages
│   │   └── modes/                               ← 7 training modes + KANA_MODE_COMPONENTS (registry)
│   │       ├── TypingMode.tsx        (typing — uses useKanaTrainer)
│   │       ├── FlashcardsMode.tsx    (flip card)
│   │       ├── MultipleChoiceMode.tsx
│   │       ├── MatchingPairsMode.tsx (kana ↔ romaji pairs, in batches)
│   │       ├── ListeningMode.tsx     (Web Speech API)
│   │       ├── WordBuilderMode.tsx   (build words from kanaWords)
│   │       └── TracingMode.tsx       (placeholder — see docs/TODO_TRACING.md)
│   ├── layout/                  ← AppLayout, DesktopSidebar, ResponsiveAppShell,
│   │                              MobileBottomNav, MobileTopBar, Footer
│   ├── quiz/                    ← MultipleChoiceQuestion, QuizCard, ResultSummary
│   ├── vocabulary/              ← FlashcardMode, WordSelectionMode, MatchingPairsMode,
│   │                              TranslationQuizMode, VocabularyCard, VocabularyQuiz
│   ├── ads/AdSlot.tsx           ← the only way a page shows an ad (rules: CLAUDE.md §4)
│   ├── content/HubGuide.tsx     ← "Como usar / Dicas para brasileiros / FAQ" block at the foot of a hub
│   └── ui/                      ← Shadcn + custom components (PageHeader,
│                                  StatCard, ProgressBar, ModuleBadge, Spinner...)
│
├── data/
│   ├── kana.ts                  ← 46 hiragana + 46 katakana + dakuten/handakuten/yoon,
│   │                              with group ('basic'|'dakuten'|'handakuten'|'yoon') and row
│   ├── kanaWords.ts             ← short words (KanaWord[]) used by WordBuilderMode
│   ├── vocabulary.ts            ← 105 words (45 N5 + 60 N4) across 15 categories + helpers
│   ├── kanji.ts                 ← KanjiItem[] by jlptLevel (N5, N4...), cross-linked to vocabulary.ts through exampleWordIds
│   ├── strokeData.ts            ← stroke-order data (see docs/TODO_TRACING.md)
│   ├── mockExams.ts             ← N5 Mini + N4 Mini, 16 questions in 4 sections each
│   ├── hubGuides.ts             ← the HubGuide copy for the 6 hubs (pt-BR)
│   └── guides/                  ← one file per /guias/:slug article + index.ts (list, lookup, date format)
│
├── hooks/
│   ├── usePageSEO.ts            ← title/description for a page; also read by the prerender
│   ├── useKanaQueue.ts          ← generic queue/session (queue, current, registerResult, endSession...)
│   ├── useKanaTrainer.ts        ← useKanaQueue<KanaItem> wrapper for TypingMode (takes KanaItem[])
│   ├── useKanaFilters.ts        ← shared preferences for script/groups/troublesome-only
│   ├── useLocalStorage.ts       ← generic typed localStorage hook
│   ├── useStudyProgress.ts      ← reads and exposes getProgressSummary() with refresh/reset
│   └── use-mobile.tsx           ← detects a viewport under 768px
│
├── pages/
│   ├── HomePage.tsx             ← landing page with hero, features, modules
│   ├── KanaHubPage.tsx          ← /kana — overview + shortcuts to the 5 sub-pages
│   ├── KanaLearnPage.tsx        ← /kana/aprender — reference table by group/row
│   ├── KanaTrainPage.tsx        ← /kana/treinar — mode selector + filters + KANA_MODE_COMPONENTS
│   ├── KanaReviewPage.tsx       ← /kana/revisar — troublesome, never seen, mastered
│   ├── KanaStatsPage.tsx        ← /kana/estatisticas — overall and per-group accuracy + reset
│   ├── KanaSettingsPage.tsx     ← /kana/configurar — groups, default mode, romaji hint
│   ├── KanjiHubPage.tsx         ← /kanji — overview + shortcuts to the 5 sub-pages (unlocked from N5 on)
│   ├── KanjiLearnPage.tsx       ← /kanji/aprender — reference table by level (N5/N4...)
│   ├── KanjiTrainPage.tsx       ← /kanji/treinar — kanji training (reading/meaning)
│   ├── KanjiReviewPage.tsx      ← /kanji/revisar — troublesome, never seen, mastered
│   ├── KanjiStatsPage.tsx       ← /kanji/estatisticas — overall accuracy and accuracy per JLPT level
│   ├── KanjiSettingsPage.tsx    ← /kanji/configurar — kanji training preferences
│   ├── VocabularyLibraryPage.tsx ← /vocabulario — browsable library (search, N5-N2 filter, pagination)
│   ├── VocabularyPage.tsx       ← /vocabulario/treinar — 4 modes + smart filters
│   ├── GuidesPage.tsx           ← /guias — list of guides (/aulas redirects here)
│   ├── GuidePage.tsx            ← /guias/:slug — one guide, rendered from data/guides
│   ├── ExamsPage.tsx            ← mock-exam hub (hero, one card per level that has an exam, history)
│   ├── ExamDetailPage.tsx       ← intro screen, timed or free mode, results with per-question review
│   ├── DashboardPage.tsx        ← /progresso — real stats
│   ├── LoginPage.tsx            ← /entrar — split screen + Clerk <SignIn/> (outside AppLayout)
│   ├── SettingsPage.tsx         ← /configuracoes — profile + theme + preferences (settings.local.ts)
│   ├── AboutPage.tsx / ContactPage.tsx / PrivacyPage.tsx / TermsPage.tsx
│   └── not-found.tsx
│
├── services/
│   ├── auth/
│   │   ├── auth.clerk.ts        ← useCurrentUser() / useSignOut() (Clerk)
│   │   └── auth.types.ts
│   ├── exams/
│   │   ├── exams.local.ts       ← save/read mock-exam attempts
│   │   └── exams.types.ts
│   ├── progress/
│   │   ├── progress.local.ts    ← THE ONLY place progress is read from or written to (localStorage)
│   │   │                          includes getWeeklyActivity() (real weekly activity, derived from the attempts)
│   │   ├── progress.remote.ts   ← syncProgressToRemote() / fetchProgressFromRemote() (D1 through Workers)
│   │   └── progress.types.ts    ← the service's internal types
│   └── settings/
│       └── settings.local.ts    ← app preferences (theme, sounds, romaji, interface language); applyTheme() applies .dark
│
├── types/
│   ├── kana.ts                  ← KanaItem, KanaType
│   ├── vocabulary.ts            ← VocabularyWord, VocabularyTrainingMode, WeakReason, WordAttemptInput
│   ├── progress.ts              ← BaseAttempt, KanaAttempt, VocabAttempt, ExamAttempt...
│   ├── exams.ts                 ← Question, Section, Exam
│   └── user.ts                  ← AuthUser, AuthSession
│
└── utils/
    ├── kana.ts                  ← checkAnswer() (normalises the input)
    ├── scoring.ts               ← calcAccuracy, shuffle, generateId
    ├── seo.ts                   ← updatePageSEO(), pageTitle(), pageDescription()
    └── storage.ts               ← storageGet/storageSet/storageClear (prefix "koto:")
```
