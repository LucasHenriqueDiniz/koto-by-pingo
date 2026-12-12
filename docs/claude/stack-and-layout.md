# Stack and layout

## Library choices

| For | Use |
|---|---|
| Routing | Wouter |
| Styling | Tailwind CSS; Shadcn/UI components in `src/components/ui/` |
| Animation | framer-motion |
| Icons | Material Symbols Outlined, through `<MaterialIcon name="..." />`. lucide-react was removed; do not bring it back |
| Audio | the `speech` port (Web Speech API behind it) |
| Stroke order | KanjiVG SVGs, fetched from jsDelivr at run time (`data/strokeData.ts`) |

There is no service worker: a tab that is already open keeps working without a network, except for stroke
order, but a reload does not.

## Where things live

```
artifacts/koto/
├── src/
│   ├── main.tsx            composition root: the only file that constructs adapters
│   ├── App.tsx             every route (Wouter)
│   ├── entry-server.tsx    render(path, locale) for the build-time prerender
│   ├── ports/, adapters/   ads, reminders, speech: the platform seams (docs/architecture/ARCHITECTURE.md)
│   ├── strings/            interface catalogues, pt-BR and en (README.md inside)
│   ├── data/               learning content, hub guides (hubGuides.ts) and guides/ (one file per article)
│   ├── services/           progress, settings, exams, auth: state and remote calls
│   ├── hooks/, contexts/   training queue, filters, SEO; locale, platform, active session
│   ├── components/         by module (kana, kanji, vocabulary, landing, layout…); shared ones in ui/
│   ├── pages/              one component per route
│   └── utils/storage.ts    the only file that touches localStorage
├── public/sitemap.xml      the list of routes the build prerenders
└── scripts/                prerender (build step); render-routes and count-missing-translations (checks)

artifacts/mockup-sandbox/   design sandbox, not published
cloudflare/                 Workers API (api/), D1 schema and migrations, wrangler.toml
docs/                       architecture and decisions, plans, pitches, research, TODO_*.md, deploy.md
```

`cloudflare/wrangler.toml` stays out of the repo root on purpose: the Pages build would read a root one as its
own config and break.
