## Patterns and conventions

### Pages
Every page opens with `<PageHeader title="..." description="..." color="#hex" />`.
It calls `usePageSEO(title, description)` (`hooks/usePageSEO.ts`) during render. A page listed in
`public/sitemap.xml` must use it: the build-time prerender reads the title and description through it,
and `scripts/prerender.mjs` fails the build when a sitemap page declares none. Older pages still call
`updatePageSEO` in a `useEffect`, which works in the browser but is invisible to the prerender.
Main container: `<div className="max-w-6xl mx-auto px-4 py-6">`.

### Responsive layout
```
Desktop (>= 1024px):   DesktopSidebar (fixed w-60) + main with lg:pl-60
                       xl+ also shows RightStudyPanel
Tablet (768–1023px):   no sidebar — MobileTopBar + MobileBottomNav (same pattern as mobile)
Mobile (< 768px):      MobileTopBar + MobileBottomNav (pb-16 on main, up to lg)
```

`AppLayout` → `ResponsiveAppShell` already handles all of it. Do not rebuild nav inside pages.

### Kana progress

**Criteria:**
| Classification | Attempts | Accuracy |
|----------------|----------|----------|
| Mastered | ≥ 5 | ≥ 85% |
| Troublesome | ≥ 3 | < 60% |
| Never seen | 0 | — |

Attempts carrying `skipped: true` count towards no metric at all.

Functions: `getWeakKana(ids, limit?)`, `getMasteredKana(ids)`, `getNeverSeenKana(ids)`, `getKanaFilterStats(ids)`,
`getKanaStats()` (global totals), `getKanaCharacterStats(kanaId)` (attempts/correct/errors/skipped/accuracy
per character), `getKanaGroupStats()` (accuracy aggregated by group: basic/dakuten/handakuten/yoon),
`resetKanaProgress()` (resets kana progress only, leaving vocabulary and mock exams alone).

`recordKanaAttempt(kanaId, correct, { mode?, skipped?, group? })` records the training mode and the
character's group alongside the attempt.

### Vocabulary progress

Same mastered/troublesome criteria.
Every attempt records a `WeakReason`: `'reading' | 'meaning' | 'listening' | 'typing'`.

Functions: `recordWordAttempt(input)`, `getWeakWords(limit)`, `getMasteredWords()`, `getNeverSeenWords()`, `getVocabStats()`.

### Kanji progress

The same mastered/troublesome/never-seen criteria as kana (above), applied per `jlptLevel`.

Functions (`services/progress/progress.local.ts`): `recordKanjiAttempt(kanjiId, correct, opts?)`,
`getWeakKanji(ids, limit?)`, `getMasteredKanji(ids)`, `getNeverSeenKanji(ids)`, `getKanjiFilterStats(ids)`,
`getKanjiStats()`, `getKanjiCharacterStats(kanjiId)`, `getKanjiLevelStats()` (accuracy per JLPT level),
`getKanjiAccuracy()`.

### Kana / Kanji pages and routes
```
/kana                ← KanaHubPage      (overview + shortcuts)
/kana/aprender       ← KanaLearnPage    (reference table by group/row)
/kana/treinar        ← KanaTrainPage    (mode selector + filters + training)
/kana/revisar        ← KanaReviewPage   (troublesome, never seen, mastered)
/kana/estatisticas   ← KanaStatsPage    (overall/per-group accuracy + reset)
/kana/configurar     ← KanaSettingsPage (groups, default mode, romaji hint)

/kanji               ← KanjiHubPage      (overview + shortcuts, unlocked after some N5 progress)
/kanji/aprender      ← KanjiLearnPage    (reference table by JLPT level)
/kanji/treinar       ← KanjiTrainPage    (reading/meaning training)
/kanji/revisar       ← KanjiReviewPage   (troublesome, never seen, mastered)
/kanji/estatisticas  ← KanjiStatsPage    (overall/per-level accuracy)
/kanji/configurar    ← KanjiSettingsPage (training preferences)
```
`KanaSubNav` — and its kanji equivalent — is rendered at the top of each module's pages (below
`PageHeader`).

### Kana groups and training modes
```ts
type KanaGroup = 'basic' | 'dakuten' | 'handakuten' | 'yoon';
// basic: plain hiragana/katakana (a~n) · dakuten: が ざ だ ば... · handakuten: ぱぴぷぺぽ · yoon: きゃ しゅ ぎょ...

type KanaTrainingMode =
  | 'typing'         // TypingMode.tsx        — type the romaji
  | 'flashcards'      // FlashcardsMode.tsx    — flip the card and self-grade
  | 'multiple_choice' // MultipleChoiceMode.tsx — pick the romaji out of 4 options
  | 'matching_pairs'  // MatchingPairsMode.tsx — match kana ↔ romaji in batches
  | 'listening'       // ListeningMode.tsx     — listen and answer (Web Speech API)
  | 'word_builder'    // WordBuilderMode.tsx   — build words from data/kanaWords.ts
  | 'tracing';        // TracingMode.tsx       — placeholder, see docs/TODO_TRACING.md
```
`KANA_MODE_COMPONENTS` (in `components/kana/modes/index.ts`) maps each mode to its component; all of
them share the same `{ items: KanaItem[]; showRomajiHint?: boolean }` interface.

### Shared kana filters
```tsx
// useKanaFilters() centralises script + enabled groups + troublesome-only
const { script, groupPrefs, onlyWeak, groupFilteredItems, filteredItems } = useKanaFilters();
// groupFilteredItems: items of the current script, restricted to the enabled groups
// filteredItems: groupFilteredItems + the troublesome-only filter (with a fallback when empty)
```
Used by `KanaTrainPage`, `KanaLearnPage` and `KanaSettingsPage`.

### Kana training hook (typing mode)
```tsx
// useKanaTrainer takes KanaItem[] (not KanaType)
const trainer = useKanaTrainer(filteredItems);
// Reset with a new list:
trainer.resetQueue(newItems);
```
For the other modes, use `useKanaQueue<T>(items)` directly — it returns
`{ queue, current, currentIndex, sessionCorrect, sessionTotal, sessionSkipped, sessionAccuracy, next, reset, registerResult, registerSkip, endSession }`.

### Vocabulary modes
```tsx
type VocabularyTrainingMode =
  | 'flashcards'        // FlashcardMode.tsx    — weakReason: 'meaning'
  | 'word_selection'    // WordSelectionMode.tsx — weakReason: 'reading'
  | 'matching_pairs'    // MatchingPairsMode.tsx — weakReason: 'reading'
  | 'translation_quiz'; // TranslationQuizMode.tsx — weakReason: 'meaning'
```

### The Pingo-sensei mascot
```tsx
<PingoMascot variant="default" size="md" />
// variants: 'default' | 'kana' | 'listening' | 'exam' | 'progress'
// sizes: 'sm' | 'md' | 'lg'
```
To use a real image: add `public/brand/pingo.png`.
