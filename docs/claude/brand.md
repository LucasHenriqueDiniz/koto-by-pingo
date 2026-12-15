# Brand

- **Name:** "Pingo Japonês", one of the Pingo apps (`pingoestudos.com`). It was "Koto" until 2026-12-13 (D12).
  The name and the links to Pingo ENEM and Pingo CNH live in `src/constants/brand.ts`; a page title reads
  "<topic> · Pingo Japonês" (`utils/seo.ts`). The copyright line names "Pingo Estudos", as the family site does.
- **Look:** the Pingo family's, as pingoestudos.com draws it (its `site.css` and `BRAND_GUIDELINES.md` in
  `concursos-app`), since 2026-12-15. Light by default; dark is a choice in the settings, on the family app's
  dark tokens. Below 1024px the site behaves like an app (brand bar, tab bar, one column); from 1024px like a
  site (top bar, side navigation, several columns, footer).
- **Logo:** Pingo's head on the brand red, the red word "Pingo" and the product in a black tag, "JAPONÊS"
  (`<BrandLogo>`; `BRAND_WORD` and `BRAND_TAG` in `constants/brand.ts`), like "Pingo ENEM" and "Pingo CNH".
  `<BrandMark>` is the head alone. The words are text, not part of the image, so a rename touches no artwork.
- **Colours:** the family palette in `src/index.css`: red `#E11D2A` (the primary) and four tones, sky, green,
  beak and grape, each with an edge, a wash, a line and an ink (`bg-pg-sky-wash`, `text-pg-green-ink`...; inside
  `data-tone="…"` they are `var(--tone)`, `var(--tone-wash)`...). Use the tokens, not the hex.
- **Building blocks:** the family's, as classes in `src/index.css`: `pg-btn` (chunky, with `pg-btn-primary`,
  `-sky`, `-success`, `-danger`, `-ghost`, `-small`, `-xl`, `-block`), `pg-panel`, `pg-card`, `pg-card-link`, `pg-tile`, `pg-chip`,
  `pg-icon-box`, `pg-progress`, `pg-ring`, `pg-hero`, `pg-crumbs`, and the type `pg-h1`, `pg-h2`, `pg-lead`,
  `pg-eyebrow`. A page's top is `<PageHeader>` (breadcrumbs, title, lead, sticker). The page bodies are
  `pg-hub` (with its rail), `pg-page` and `pg-legal` (via `<EditorialPage>`); section tabs are `pg-dashnav`,
  long text `pg-prose`, an empty page `pg-empty` (`docs/claude/patterns.md`, "Pages").
- **Practice screens:** the family's question page, ported from pingoestudos.com: `pg-qlayout` (the question
  and, from 1024px, a 320px rail), `pg-statement`, `pg-option` (a key letter, the text and a mark: `data-mark`
  selected, correct, wrong or faded), `pg-answer-bar` (the bar at the bottom, green or red with `data-state`),
  `pg-feedback`, `pg-explain`, `pg-tip` ("Dica do Pingo"), `pg-lessonbar` (a phone session's bar) and
  `pg-progress-card`. Build a screen from `components/practice/`, not from the classes by hand
  (`docs/claude/patterns.md`, "Practice screens").
- **Fonts:** `Nunito` for everything, served from `public/fonts/` like the family serves it (variable, 200 to
  1000; body 500, titles 900), and `Noto Sans JP` for Japanese text (`font-japanese`).
- **Mascot:** Pingo, the sticker penguin that every Pingo app uses since 2026-12-15. The canonical drawings are
  in the `concursos-app` repo, `public/site/art/`, live on pingoestudos.com: a navy body (about `#2D2F48`), a
  rounded tuft of 3 or 4 locks, a white face mask, pink cheeks, an orange beak and feet, a thick navy line and a
  white die-cut border. Here he is the guide of the Japanese studies, Pingo-sensei.

## Where Pingo appears

| File | What it is |
|---|---|
| `public/pingo-{laptop,hiragana,celebrate,showing,writing}.webp` | The poses (`constants/landingAssets.ts`): `celebrate` on the landing's hero, `laptop` on the home, `hiragana` on the path, `writing` on the footer's hill |
| `public/pingo-{celebrate,crying,happy}-360.webp` | The family's small stickers (`constants/stickers.ts`, `<Sticker>`): `celebrate` after a right answer and a finished round, `crying` after a wrong one, `happy` beside "Dica do Pingo". Copied from `concursos-app`, `public/site/` |
| `public/pingo-logo-96.webp` | The head in the logo of the top bar and the footer: the family header's own file (`concursos-app`, `public/site/pingo-icon-96.webp`), so the logo is the same as on pingoestudos.com |
| `public/pingo-icon-128.webp` | The mark alone (`<BrandMark>`) on the About and sign-in pages, drawn for the favicon in PR #46 on the old red |
| `public/favicon.ico`, `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png` | The browser and home-screen icons |
| `public/og-image.png` | The picture a shared link shows (1200 × 630, set in `index.html`) |
| `android/app/src/main/res/drawable-*/ic_launcher_*.png` | The Android icon and splash, once the app is merged |

## How the art was made (2026-12-15)

- **Poses.** `hiragana` is the `japones` sticker of the family (Pingo holding the あ card); `celebrate`,
  `showing` and `writing` are the family's stickers of the same name. `laptop` has no sticker in the family, so it
  was drawn with ChatGPT's image tool, given two family stickers as the style and the old laptop pose as the idea;
  its navy came out lighter and was pulled to the stickers' colour, and specks under 8 % alpha were removed.
  Each pose takes the size and place that the old pose had on its square canvas, now a transparent
  640 × 640, so no box and no figure on the landing moved; saved as WebP at quality 85, they are 22 to 39 KB
  each, where the PNGs were 0.6 to 0.9 MB.
- **Icon.** Not a new drawing: the head of the family's `happy` sticker, cut below the cheeks, on the brand red.
  On Android's 108 dp canvas the head is 70 dp wide and the cut sits at 90 dp, below the 72 dp that a launcher
  shows, so no mask shape reveals it. The web mark and the favicons are that same 72 dp square.
- **Share image.** An HTML page with the site's fonts, the `japones` sticker and the tagline, captured at
  1200 × 630 by a headless browser and reduced to 256 colours (63 KB).
- The large masters are not kept in the repo: the family's are in `concursos-app`.
