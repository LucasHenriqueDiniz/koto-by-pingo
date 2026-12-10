---
status: done
kanban: ee1c79a4-f4a7-4e61-8d20-abd777579e23
---

# Slice 7 — English UI and meanings

**Delivers**
- typed string catalogues, one pair per area: `src/strings/pt-BR/<namespace>.ts` (the source) and `src/strings/en/<namespace>.ts`. The locale starts as pt-BR and is changed in Settings → Idioma (Automático, Português (Brasil), English); it does not follow the device unless the visitor picks Automático, so an English-language crawler still gets pt-BR;
- `meaningEn` on 145 kanji and their 102 inline examples, 45 vocabulary words, 14 kana words and 46 kana examples;
- English titles, prompts, options and explanations for the 32 mock-exam questions (16 each in N5 and N4, since PR #16 grew them from 12);
- the CLAUDE.md product-language rule updated, as decision D9 in `docs/architecture/ARCHITECTURE.md`.

**Out of scope.** These stay pt-BR:
- the 3 guides from PR #16 (`/guias`);
- the hub guides, which the English UI hides instead of mixing languages;
- About, Privacy and Terms;
- the API's error strings.

**Needs** slice 2. It is independent of the Android slices.

**Tests**
- `pnpm --filter @workspace/koto run build` exits 0 with every catalogue key typed. `build` now runs `tsc` first.
- A missing key fails the build.
- With the interface in `en`, the UI and the meanings are English on `/`, `/kana/treinar`, `/kanji/aprender`, `/vocabulario/treinar` and `/simulados`.
- With `pt-BR`, the pages are identical to PR #16's build (`node scripts/render-routes.mjs`, every route, byte for byte).
- The prerendered HTML stays pt-BR. An `en` browser swaps it for English with no hydration error.
- `node scripts/count-missing-translations.mjs` counts content without English: 0.

**Done when** the count is 0 and both locales render the five pages above.

## Where it stands, 2026-12-10

It is on branch `claude/koto-english-ui`, stacked on PR #16, and is neither pushed nor merged. D9 is proposed until the owner merges it.

| check | result |
|---|---|
| `build` | exit 0 |
| `build` with `backHome` deleted from `en/common.ts` | exit 2, `TS2741: Property 'backHome' is missing` |
| pt-BR, 31 routes rendered against the baseline (PR #16 + the `/contato` fix) | 30 identical byte for byte; `/configuracoes` differs only in its language section, the new selector |
| content without English | 0 of 556 (247 kanji texts, 60 kana, 45 vocabulary, 204 exam texts) |
| `pickLocale` | 10 of 10 device and preference cases |
| browser, `en` | the 5 routes; one kana session; a vocabulary session where the right answer counts; the N5 exam end to end, 16/16 answered, results and review in English |
| browser, `pt-BR` | the N4 exam end to end in Portuguese; switching back to Automático in a pt-BR browser restores Portuguese |
| console over 8 page loads | 0 errors, no hydration warning (`createRoot` replaces the prerendered markup and does not hydrate it) |
| static HTML (`dist/public/*.html`) | `lang="pt-BR"` and Portuguese text |

The browser's own language cannot be changed in the test pane, so the device path is covered by `pickLocale` and the override path by clicking Settings → English.
