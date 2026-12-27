# The Play kit

What goes in the Play Console for `com.pingo.japones`. The files are the source: when the Console and a file differ,
fix one of them the same day. The texts are pt-BR because the owner pastes them.

| File | What it is |
|---|---|
| `listing-pt-BR.md`, `listing-en.md` | the text of the listing, field by field |
| `play-console.md` | the answers to the Console's forms, and why |
| `play-icon-512.png` | the icon |
| `feature-graphic-*.png`, `screenshots/` | the images, drawn by `compose.mjs` |
| `check-kit.mjs` | checks lengths, image sizes, forbidden words and the numbers against the app's data |

Run `node store/check-kit.mjs` after any change here, or to the size of the path, the kana or the kanji.

## Making the images again

1. **Take the pictures of the app.** On GitHub's emulator, with no network, so no ad can be in them:

   ```bash
   gh workflow run android.yml --ref <branch> -f store_shots=true
   gh run download <run id> -D <pictures>
   ```

   The study in them is made up by `artifacts/koto/scripts/android-store-shots.mjs`; the screens are the app's own.
2. **Serve the built site**: `pnpm --filter @workspace/koto run build`, then `... run serve`.
3. **Compose**, with any Playwright that has Chromium:

   ```bash
   PLAYWRIGHT=<module> node store/compose.mjs http://localhost:<port> <pictures> store
   ```

4. Look at every image, then run `node store/check-kit.mjs`.

The path's lessons are in Portuguese only (decision D11), so the English listing shows neither the path nor a lesson.
