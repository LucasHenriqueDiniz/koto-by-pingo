# Interface strings

The interface speaks pt-BR and English. pt-BR is the source; English is typed against it, so a key
missing from `en/` fails `tsc`, and `pnpm --filter @workspace/koto run build` runs `tsc` first.
The decision and its limits are in `docs/architecture/ARCHITECTURE.md`, "Interface language".

## Layout

| File | What it holds |
|---|---|
| `locale.ts` | `Locale`, `pickLocale` (device + saved preference → locale), `LocalizedText`, `meaningIn` |
| `pt-BR/<namespace>.ts` | the source catalogue for one area: `export const kana = { … }` |
| `en/<namespace>.ts` | the same keys: `export const kana: typeof source = { … }` |
| `index.ts` | `Strings` (the catalogue type) and `catalogues` |
| `app.ts` | what the Android app says in other words than the site ("aparelho", not "navegador"; "toque", not "clique") |

Namespaces: `common` (shell, 404, contact), `landing`, `kana`, `kanji`, `vocabulary`, `exams`, `app`
(home, progress, settings, sign-in).

## Using them

```tsx
const t = useStrings();              // contexts/LocaleContext
<h1>{t.kana.train.title}</h1>
<p>{t.kana.train.correctCount(3)}</p> // interpolation and plurals are functions

const { locale } = useLocale();       // for content that carries its own translations
meaningIn(word, locale);              // meaningPt / meaningEn on kana, kanji and vocabulary data
exam.title[locale];                   // LocalizedText in data/mockExams.ts
```

- A module-level array of options keeps its ids and icons; the labels move to the catalogue,
  looked up by id. `data-testid` values come from those fixed ids, never from a translated label.
- Data that is the same in every locale (a Japanese answer option) uses `sameInEveryLocale('は')`.
- `usePageSEO` takes catalogue strings too. The prerender always renders pt-BR, so the static HTML
  and its `<title>` stay Portuguese.

## What stays Portuguese

The guides (`data/guides/`), the hub guides (`data/hubGuides.ts`, which the English interface hides),
the About, Privacy and Terms pages, and the API's error strings. They are written for Brazilian
readers, and a translation is content work of its own.

## Checking a change

`node scripts/render-routes.mjs <dir> [locale]` renders every route's first screen with the server
entry. Render pt-BR before and after a change and compare the files: they must be identical.
