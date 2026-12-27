# Brand

How a page is drawn is in [art-standard.md](art-standard.md), which wins where the two differ. Pages that have not moved to
it yet follow the notebook described here.

- **Name:** "Pingo Japonês", one of the Pingo apps (`pingoestudos.com`). It was "Koto" until 2026-12-13 (D12).
  The name lives in `src/constants/brand.ts` and the other Pingo apps in `src/family/`; a page title reads
  "<topic> · Pingo Japonês" (`utils/seo.ts`). The copyright line names "Pingo Estudos", as the family site does.
- **Look:** a Japanese school notebook (December 2026): off-white paper, black ink, rose ruling and one red, the
  stamp's. Every kana sits in its square with a dotted cross and its reading in the margin; Pingo's stamp marks
  what is mastered, a folded red corner what is to review, and the footer is the notebook's red cover. Green is
  only for a right answer. Light by default; dark is a choice in the settings. Below 1024px the site behaves like
  an app (brand bar, tab bar, one column); from 1024px like a site (navigation on top, several columns, footer).
  The navigation is in the middle of the header, where the other areas have a column at the left: the scenes and the
  notebook take the whole width of the screen, and a column would cut 270px from them.
- **Bars and logo:** the header and the tab bar are the family's, the same to the pixel as on pingoestudos.com:
  Nunito, white (dark in the dark theme), blue for where you are, and the area's tag. They are not drawn here
  ([ecosystem.md](ecosystem.md), "The shell"). The logo (`<BrandLogo>`) is Pingo's head on this area's pink,
  `#C9246F`, the red word "Pingo" and "Japonês" in the pink tag. Pink stays in the bars and the logo: the pages keep
  their one red. `<BrandMark>` is the head on the brand red, as in the favicon.
- **Colours:** in `src/index.css`: red `#E11D2A`, ink, paper, the ruling (`--pg-line-2`) and green. The family's
  other tones (sky, beak, grape) still exist as tokens, all of them ink here, so a page with an old `data-tone`
  brings no second colour in. Use the tokens, not the hex.
- **Building blocks**, as classes in `src/index.css`:
  - the page: `pg-btn` (a key with a thick edge: `pg-btn-primary`, `-success`, `-small`, `-xl`, `-block`), `pg-link`,
    `pg-key` (one icon), `pg-ruled` (a list ruled like the page), `pg-chip`, `pg-fold`, `pg-skeleton`, and the type
    `pg-h1`, `pg-h2`, `pg-section-title`, `pg-lead`. What they lie on, and how they look there, is the art standard's
    ([art-standard.md](art-standard.md));
  - the notebook, `nb-*`: `nb-cell` and `nb-square` (a kana in its square, `data-state` new, learning, weak or
    mastered), `nb-table`, `nb-strip`, `nb-paper` (the square to write in), `nb-sheet`
    (the reading sheet), `nb-word`, `nb-stamp`, `nb-index` (a list of places beside a text), `nb-choice` (one way to
    choose). Their components are in `components/notebook/`. The stamp goes in the
    margin of a square, never over the kana;
  - what moves by itself (the squares that write themselves, the board on the sign-in page, the kana
    leaving the footer's notebook) goes through `hooks/usePassiveLoop.ts`: only on screen, a set number of times and
    never with reduced motion. One to a page.
- **Practice screens:** `nb-ask` (the kana or the word on squared paper, its reading to fill in, and the answers
  beside it: `components/practice/Ask.tsx`), `nb-flip` (a study card), `nb-canvas` (a square to draw in), `pg-qlayout` (the question and, from 1024px, a 320px rail), `pg-statement`, `pg-option` (a key
  letter, the text and a mark: `data-mark` selected, correct, wrong or faded), `pg-answer-bar` (green or red with
  `data-state`), `pg-feedback`, `pg-explain`, `pg-tip`, `pg-lessonbar` and `pg-progress-card`. Build a screen from
  `components/practice/`, not from the classes by hand (`docs/claude/patterns.md`, "Practice screens").
- **Fonts**, all under the OFL: `Zen Kaku Gothic New` (500, 700, 900) for the interface and `Klee One`, the hand of
  Japanese school books, for every kana and kanji (`font-japanese`) and the labels written on the page
  (`font-hand`). They are served from `public/fonts/`, cut to what the site draws; the kanji come from
  `src/fonts.kanji.css`, a file per slice, fetched when a page has one of its characters.
- **Mascot:** Pingo, the sticker penguin that every Pingo app uses since 2026-12-15. The canonical drawings are
  in the `concursos-app` repo, `public/site/art/`, live on pingoestudos.com: a navy body (about `#2D2F48`), a
  rounded tuft of 3 or 4 locks, a white face mask, pink cheeks, an orange beak and feet, a thick navy line and a
  white die-cut border. Here he is the guide of the Japanese studies, Pingo-sensei.

## Where Pingo appears

| File | What it is |
|---|---|
| `public/pingo-{laptop,hiragana,celebrate,showing,writing}.webp` | The poses (`constants/landingAssets.ts`): `celebrate` on the landing's hero, `laptop` on the home, `hiragana` on the path, `writing` on the footer's hill |
| `public/pingo-sit-{400,720}.webp` | Pingo awake on the front page and the home (`<LivePingo>`): the `laptop` pose with the laptop turned into a red notebook and no eyes, which the component draws. `pingo-jump-*` is the end of the same scene |
| `public/pingo-{celebrate,crying,happy}-360.webp` | The family's small stickers (`constants/stickers.ts`, `<Sticker>`): `celebrate` after a right answer and a finished round, `crying` after a wrong one, `happy` beside "Dica do Pingo". Copied from `concursos-app`, `public/site/` |
| `public/pingo-stamp.webp` | The red stamp of a mastered kana, a finished step and a day of practice (`<Stamp>`) |
| `public/pingo-head-96.webp` | The head, cut out, in the logo and in each line of the family's menu, over the area's colour: a copy of the family's file (`scripts/family-shell.mjs`) |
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
