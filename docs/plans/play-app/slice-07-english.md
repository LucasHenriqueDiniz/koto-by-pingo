---
status: todo
kanban: ee1c79a4-f4a7-4e61-8d20-abd777579e23
---

# Slice 7 — English UI and meanings

**Delivers**
- typed string catalogues `strings/pt-BR.ts` and `strings/en.ts`, chosen by the device locale and overridable in settings;
- `meaningEn` on 145 kanji, 45 vocabulary words and 15 kana words;
- English prompts and explanations for the 12 mock-exam questions;
- the CLAUDE.md product-language rule updated, as a dated decision in `docs/architecture/ARCHITECTURE.md`.

**Needs** slice 2. It is independent of the Android slices.

**Tests**
- `pnpm --filter @workspace/koto run build` exits 0 with every catalogue key typed.
- A missing key fails the build.
- With the browser set to `en`, the UI and the meanings are English on `/`, `/kana/treinar`, `/kanji/aprender`, `/vocabulario/treinar` and `/simulados`.
- With `pt-BR`, the pages are identical to `main`.
- A script counts items without `meaningEn` in `kanji.ts`, `vocabulary.ts` and `kanaWords.ts`: 0.

**Done when** the count is 0 and both locales render the five pages above.
