# Patterns and conventions

## Pages

A page is a `div.k-page` made with the pieces of `components/kit/` ([art-standard.md](art-standard.md)). It opens with
`<PageTop title lead crumbs pose board />` (breadcrumbs, a big title, a lead and one of Pingo's poses; buttons or `Tag`s
go in as children), and below it each subject is a `<Surface on="…">`, a material across the whole window with its content
in the page's column. The last one has `last`, meets the footer and holds the end-of-page ad. What is on a surface:

- **A tool or a long list** (a chart, the word bank, a JLPT list): in a `<Notebook>`.
- **Ways to practise**: `<Head>` and `<ModeNotes>` on the cloth. **Numbers**: `<NumberNotes>`.
- **Text, forms, settings**: a `<Sheet>` each, two by two in a `k-pair`; a long text with an index beside it in `k-lesson`.
- **Editorial** (about, privacy, terms, contact, credits): `<EditorialPage>` with `<EditorialSection title>`
  children. From three sections on it adds a table of contents at the left.
- **A question open**: `k-page k-session` around the session bar and a `<PracticeLayout paper>`.
- **Nothing there** (a wrong address): a `<Sheet className="k-lost">`.

A section with sub-pages (kana, kanji) puts `<SectionTabs>` (`components/ui/SectionTabs.tsx`, the family's
`pg-dashnav`) right after the top. On paper, a section has a `pg-section-title`; lists in `pg-ruled`; a choice of filter
in `pg-chip`s with `aria-pressed`.
The bar of a score takes its colour from
`accuracyTone(pct)` (`constants/tones.ts`), as `data-tone`.

The title and description for search engines come from `usePageSEO(title, description)`
(`hooks/usePageSEO.ts`), called during render. A page listed in `public/sitemap.xml` must use it: the
prerender reads them through it, and `scripts/prerender.mjs` fails the build when a sitemap page declares none.
Some pages outside the sitemap still call `updatePageSEO` in a `useEffect`, which works in the browser and is
invisible to the prerender.

**A new page** touches `src/pages/`, the route in `App.tsx`, its strings in both catalogues, and the nav:
`TopBar.tsx` for every section, `MobileBottomNav.tsx` only for the five main ones. If search engines
should index it, add it to `public/sitemap.xml`, which also gets it prerendered.

**A new guide** (`/guias/:slug`) is `src/data/guides/<slug>.ts` exporting a `Guide` (`src/types/guides.ts`), an entry in
the `guides` array of `src/data/guides/index.ts`, and a sitemap line. Guides are pt-BR only. The author byline
stays a TODO in `GuidePage.tsx` until the owner reads the guide and signs it (`/sobre` already says who makes the site).

Vocabulary, kanji and mock-exam questions: use the `learning-content` skill.

## Responsive layout

`AppLayout` → `ResponsiveAppShell` handles all of it, with the bars of the family ([ecosystem.md](ecosystem.md), "The
shell"). `TopBar` is on top everywhere (66px, 78px from 1024px: `--app-header-h`, which a sticky bar below it uses as its
`top`) and holds the navigation from 1024px (`lg`): five places and no room for a sixth, with Kana, Kanji and Vocabulário
under "Treinos". Below that, `MobileBottomNav`, the tab bar, on tablets too. The footer is on every size, and only
on the site: in the Android app (`isApp` of `usePlatform()`) Kana, Kanji and the guides are at the end of the home
(`components/home/MoreToStudy.tsx`) and the pages about the app in the settings.
`/entrar` renders outside the shell.

`/` is the invitation (`LandingPage`) for a newcomer and the study home (`HomePage`) for whoever already studied in
this browser (`hasStudied`). The prerendered file is the invitation; the script in `index.html` hides it before the
first paint for a returning learner (`data-studied`), and `main.tsx` takes the mark away.

The lessons of the path are half a megabyte: only `/trilha` imports `data/path`. Any other page reads
`data/path/outline.ts`, the levels and steps without their lessons; after editing a step's id, title, summary or
kana, run `node scripts/path-outline.mjs` (a test compares the two).

While a session is active (`useRegisterActiveSession`), the footer hides and the nav asks
before leaving. A session that is stored as it goes registers with `{ kept: true }`, as the mock exam does: the
question then says that the answers are kept, and closing the tab asks nothing.

A session that takes the whole page registers with `{ focus: true }`: on a phone the shell then
hides the top bar and the tab bar (`data-focus` on its root), the page renders a `<SessionBar>` in their place,
and the answer bar is fixed to the bottom of the screen. The trainers, the vocabulary modes, the JLPT study
rounds, the mock exams and the placement test do; a practice inside a page (a lesson's quiz, a kana step) does not.

## Progress criteria

The same for kana, kanji and words:

| Classification | Attempts | Accuracy |
|----------------|----------|----------|
| Mastered | ≥ 5 | ≥ 85% |
| Troublesome ("weak") | ≥ 3 | < 60% |
| Never seen | 0 | — |

Attempts with `skipped: true` count towards no metric. The one exception is the timed mock exam: its score is over
every question, skipped ones included, as in a real exam, while free practice is scored over the answered ones. The
result screen and the history both take the score and its label from `scoreAttempt` (`services/exams/examRun.ts`).

Each module has its own set in `services/progress/progress.local.ts`, with parallel names:
`recordKanaAttempt`, `recordKanjiAttempt`, `recordWordAttempt`; `getWeak…`, `getMastered…`, `getNeverSeen…`, `get…Stats`.
Extend the matching set rather than computing a classification in a component. A word attempt also records a
`WeakReason` (`reading`, `meaning`, `listening`, `typing`), which the training mode decides.

Every kind of practice counts for the streak, the week and the calendar (`getStudyDays`). Recording an attempt or a
mock exam is enough; a drill that stores no dated answer calls `recordStudy(answers)`, as the lesson quiz and the JLPT
lists do.

## Kana and kanji modules

Both have the same six pages: hub, `aprender` (reference table), `treinar` (mode selector, filters, training),
`revisar`, `estatisticas`, `configurar`. `KanaSubNav` / `KanjiSubNav` is rendered at the top of each, below
`PageTop`.

`useKanaFilters()` and `useKanjiFilters()` hold the shared filters. `groupFilteredItems` applies the enabled kana
groups; `filteredItems` also applies troublesome-only, and falls back to the unfiltered list when nothing
matches, so a trainer never gets an empty queue.

## Training modes

`KANA_MODE_COMPONENTS` and `KANJI_MODE_COMPONENTS` (`components/<module>/modes/index.ts`) map each mode to its component.
Every kana mode takes `{ items, showRomajiHint? }`, every kanji mode `{ items }`.

`useKanaQueue<T>(items, module?)` is the generic queue and session (the kanji modes use it too, with
`'kanji'`); it does not check answers. `registerResult` also saves the session, so a mode has nothing to do on
the way out. `useKanaTrainer(items)` wraps it for the typing mode. Both take items, not a script name, and
restart with a new list through `reset(newItems)` / `resetQueue(newItems)`.
What a mode clears between rounds depends on `currentIndex`, not on the item: a queue of one brings the same item back.

**A new kana mode** needs the `KanaTrainingMode` type, a component in the registry, an icon in `KANA_MODE_ICONS`, its copy
under `kana.modes` in both catalogues, and an entry in the `KANA_MODES` array of `KanaModeSelector.tsx`. The compiler
catches all of them except the last, which just leaves the mode out of the selector.

Things on one screen that would read or sound the same (two "zu" tiles, お and を by ear) are two right answers with only one
accepted. `pickDistinct` (`utils/rounds.ts`) picks a round or the wrong options without them.

Vocabulary modes are the four in `VocabularyTrainingMode`, one component each in `components/vocabulary/`.
They practise exactly the words of the filter (`wordsInScope`, `utils/words.ts`), which can be one or none, so a quiz takes
its wrong options from the whole vocabulary.

### Practice screens

Every screen that asks something is built from `components/practice/`, so they all look like a question of
pingoestudos.com:

- `PracticeLayout` (the column and the rail), `PracticeHead` (crumbs, title, topic), `SessionCard` and
  `PingoTip` for the rail, `SessionBar` for a focused session on a phone.
- `Ask` for a question about a kana or a word: the squared paper with the band of the reading, and the answers
  beside it. `FlipCard` is a study card, and `ModeSwitch` the list of the other modes in the rail.
- `ChoiceList` for the options: one tap answers (drills stay fast; the family's "select, then Verificar" is
  not used here), A–F or 1–6 pick from the keyboard, and the marks come from `selectedId` and `correctId`.
  `PairBoard` is the two columns of a matching mode.
- `AnswerBar` under them, with `NextButton` (focused, so Enter moves on) and `useFeedbackTitle` for the
  family's "Mandou bem!" or "Quase lá!". Its container must leave the bar room at the sides: use
  `px-[var(--pg-gutter)]`, which the bar's negative margins match.
- `SessionStats` under a trainer: attempts, right answers and accuracy.

The copy they share is the `practice` catalogue (`strings/pt-BR/practice.ts`): the feedback titles, the
hints and one Pingo tip per kind of screen.

## Learning path

`/trilha` is the map of the seven levels in `data/path/index.ts` (`PATH_LEVELS`), with the links to every step under it;
`/trilha/:level` is one level, its steps along a road; `/trilha/:level/:step` renders one step. A step is
`kind: 'kana'` (kana ids from `data/kana.ts`, practised with the kana modes, done when every kana is mastered) or
`kind: 'lesson'` (blocks and a quiz, done at `PASS_SCORE`). `getPathStepStatuses` in `progress.local.ts` is the only place
that decides whether a step is done. Lesson prose and mnemonics (`data/path/mnemonics.ts`) are pt-BR only (D11); titles,
summaries, example translations and non-Japanese quiz options carry both locales. A new step needs a sitemap line, which
the content check enforces.

The path pages and everything they import load on demand (`pages/PathRoutes.tsx`), so `App.tsx` imports them from
there, never from the page files, and code outside the path must not import `data/path` or `components/path`: that would
pull the lessons back into the main bundle. The progress service reads `PASS_SCORE` from `data/path/score.ts` for that reason.
