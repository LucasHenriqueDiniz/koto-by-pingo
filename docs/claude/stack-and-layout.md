# Stack and layout

## Library choices

| For | Use |
|---|---|
| Routing | Wouter |
| Styling | Tailwind CSS; Shadcn/UI components in `src/components/ui/` |
| Animation | CSS, and `usePassiveLoop` for what moves by itself |
| Icons | Material Symbols Outlined, through `<MaterialIcon name="..." />`. lucide-react was removed; do not bring it back |
| Audio | the `speech` port: recorded voices (`adapters/recorded`, files in R2, made by `scripts/voices`) over the voice of the device, which is the Web Speech API on the site and the device's TTS in the Android app (its WebView has no Web Speech API) |
| Stroke order | KanjiVG: the kana in `data/kanaStrokes.json` (made by `scripts/kana-strokes.mjs`), the kanji fetched from jsDelivr at run time (`data/strokeData.ts`), but in `data/kanjiStrokes.json`, by the same script, in the Android app |

There is no service worker: a tab that is already open keeps working without a network, except for the strokes
of the kanji, but a reload does not. The Android app carries its files and fonts, so it opens offline.

## Where things live

```
artifacts/koto/
├── src/
│   ├── main.tsx            the site's composition root: where its adapters are constructed
│   ├── main.android.tsx    the Android app's, with its own adapters and the fonts bundled
│   ├── App.tsx             every route (Wouter)
│   ├── entry-server.tsx    render(path, locale) for the build-time prerender
│   ├── ports/, adapters/   ads, reminders, speech, accounts: the platform seams (docs/architecture/ARCHITECTURE.md)
│   ├── strings/            interface catalogues, pt-BR and en (README.md inside)
│   ├── data/               learning content, hub guides (hubGuides.ts) and guides/ (one file per article)
│   ├── services/           progress, settings, exams, auth: state and remote calls
│   ├── hooks/, contexts/   training queue, filters, SEO; locale, platform, active session
│   ├── components/         by module (kana, kanji, vocabulary, landing, layout…); the squares, the board to write on
│   │                       and the stamps in notebook/; shared ones in ui/; the art standard's pieces in kit/
│   │                       (art-standard.md); the first screen, what moves and the page turns in scene/
│   ├── styles/             kit.css (the standard), stage.css (the first screen), blocks.css (front page and home),
│   │                       trip.css (the path); everything older is in index.css
│   ├── pages/              one component per route
│   └── utils/storage.ts    the only file that touches localStorage
├── public/sitemap.xml      the list of routes the build prerenders
├── scripts/                art/ (draws public/art/, styles/tiles.css and components/path/scenes.json: art/build.mjs);
│                           prerender, vite-android-shell (build steps); render-routes,
│                           count-missing-translations, android-smoke (checks)
├── capacitor.config.ts     the Android package name (also the namespace and Java package in android/)
└── android/                Capacitor's native project: hand-edited, except what its .gitignore lists

artifacts/mockup-sandbox/   design sandbox, not published
cloudflare/                 Workers API (api/), D1 schema and migrations, wrangler.toml
docs/                       architecture and decisions, plans, pitches, research, TODO_*.md, deploy.md
```

## The Android app

`pnpm --filter @workspace/koto run build:android` type-checks, bundles the app into `dist/android` and
copies it into `android/`. It needs neither `VITE_CLERK_PUBLISHABLE_KEY` nor an Android SDK. The APK comes
from `.github/workflows/android.yml`, which also checks it on an emulator with `scripts/android-smoke.mjs`.

To change what the app shows, add to a port; do not test for the platform inside a component. What differs
from the site today: no sign-in, no landing page (`/` is the study home), and AdMob instead of AdSense: one banner anchored above
the tab bar, behind UMP consent, never on a drill (`src/adapters/android/ads.tsx`).

`cloudflare/wrangler.toml` stays out of the repo root on purpose: the Pages build would read a root one as its
own config and break.
