# Brand

- **Name:** "Pingo Japonês", one of the Pingo apps (`pingoestudos.com`). It was "Koto" until 2026-12-13 (D12).
  The name and the links to Pingo ENEM and Pingo CNH live in `src/constants/brand.ts`; a page title reads
  "<topic> · Pingo Japonês" (`utils/seo.ts`). The copyright line names "Pingo Estudos", as the family site does.
- **Wordmark:** Pingo's head on the brand red (`<BrandMark>`, from `public/pingo-icon-128.webp`) plus the name
  in `font-heading`. The name is text, not part of the image, so a rename touches no artwork.
- **Primary color:** `#ac2b2f`, the brand red. The full tokens are in `src/index.css`; use them instead of the hex.
- **Fonts:** headings `Plus Jakarta Sans` (`font-heading`), body `Inter`, Japanese text `Noto Sans JP`
  (`font-japanese`).
- **Mascot:** Pingo, the sticker penguin that every Pingo app uses since 2026-12-15. The canonical drawings are
  in the `concursos-app` repo, `public/site/art/`, live on pingoestudos.com: a navy body (about `#2D2F48`), a
  rounded tuft of 3 or 4 locks, a white face mask, pink cheeks, an orange beak and feet, a thick navy line and a
  white die-cut border. Here he is the guide of the Japanese studies, Pingo-sensei.

## Where Pingo appears

| File | What it is |
|---|---|
| `public/pingo-{laptop,hiragana,celebrate,showing,writing}.webp` | The landing's poses (`constants/landingAssets.ts`) |
| `public/pingo-icon-128.webp` | The mark of the header, footer, About and sign-in pages |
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
