---
tags:
  - architecture
  - status/active
---

# Architecture — Koto by Pingo, and the Pingo platform around it

## The shape

Pingo is two products in two repos. Each product ships a **site** and an **Android app** from its own code:

| product | repo | site | Android app | backend |
|---|---|---|---|---|
| Koto (Japanese) | `koto-by-pingo` (public) | Vite SPA on Pages, `koto-by-pingo.pages.dev` | Capacitor 8 shell around the same build | Worker `koto-by-pingo` + D1 `koto_by_pingo` |
| Pingo questions apps (ENEM first, CNH second) | `concursos-app` (private) | Expo static web export on Pages | Expo native, built on Expo Build (EAS) | Worker `concursos-app-spike` + D1 of the same name |

`concursos-scrapper` feeds the questions D1 and ships nothing to users.

```
koto-by-pingo/
├── artifacts/koto/        the web app (React 19, Vite, Wouter) — also the app's webDir
│   ├── src/ports/         ads · reminders · speech — the only platform seams (pitch: play-app)
│   └── src/strings/       pt-BR and English interface catalogues (D9)
├── artifacts/koto/android Capacitor's generated project, committed
├── cloudflare/            Worker + D1 for optional sync
└── docs/                  pitches · research · plans · this file
```

What the two products share is **convention, not code**:

- Clerk JWT checked in the Worker, with data scoped `WHERE user_id = ?`;
- the ad-placement rules (CLAUDE.md §4);
- one AdMob account;
- one Play developer account;
- one tester list.

## Ports

Koto's web build talks to the device through three ports, chosen at startup by `Capacitor.isNativePlatform()`:

| port | web adapter | Android adapter |
|---|---|---|
| `ads` | AdSense slot | AdMob banner behind UMP consent |
| `reminders` | none (no-op) | local notification |
| `speech` | Web Speech API | device TTS through the WebView |

Where they live (slice 2 of plan play-app, 2026-12-09):

- `src/ports/{ads,reminders,speech}.ts` are the contracts; `src/ports/platform.ts` bundles them.
- `src/adapters/web/` holds the web set. The web `ads` adapter renders nothing until AdSense approves the site; the real ad unit goes there then. An empty placeholder box on every page read as a site under construction (AdSense audit, 2026-12-09).
- `main.tsx` is the composition root and the only file that constructs an adapter. Components read the set through `usePlatform()` (`contexts/PlatformContext.tsx`), and pages show ads only through `<AdSlot>`.
- The `ads` port is a **component**, `Slot`, not the pitch's `showBanner(slot)` / `hideBanner()`. A web ad is an element inside the page, so the page has to say where it goes. The Android adapter's `Slot` can call AdMob's show and hide on mount and unmount.
- This diverges from the house layout (`ports/driven/`, `adapters/driven/<resource>/`) on purpose. These three are the app's only driven ports, and the plan's checks name `adapters/web`.

The "no ads" entitlement is **not** a fourth port. It is a property of the Android `ads` adapter: the adapter asks Play Billing whether `remove_ads` is owned, and if so it renders nothing. The web adapter never sells it.

## Decisions

Decisions D1–D8 were all made on 2026-12-09, from [[2026-12-09-pingo-platform]] (`docs/research/2026-12-09-pingo-platform/research.md`). D9 came with slice 7 of plan play-app. D10 and D11 came with the learning-path pitch, from [[2026-12-13-open-japanese-data]] (`docs/research/2026-12-13-open-japanese-data/research.md`).

### D11 — Path lessons are written in pt-BR only, for now

**Status.** Proposed on 2026-12-13 with the learning-path pitch.

**Context.**
- D9 keeps editorial content (the guides, the hub guides, About) in pt-BR, and hides the hub guides in the English interface.
- The path's lessons are editorial too: explanations of kana, particles and grammar, written for Brazilians. Writing each in two
  languages doubles the work and the review, and a wrong explanation is worse than none.
- Hiding the lessons in English would hide the path itself, which is the main way into the app.

**Decision.**
- Lesson prose and mnemonics are pt-BR only. Mnemonics are language-bound anyway: they lean on Portuguese words.
- Everything else on the path follows D9: interface strings in both catalogues, and every Japanese example carries `pt-BR` and
  `en` translations, as do quiz options that are not Japanese.
- In the English interface, the path shows a one-line note that lesson text is in Portuguese for now.

**Rules out.** Machine-translated lesson text. An English version of a lesson is written and reviewed as content, lesson by
lesson, or not at all.

### D10 — Open data under its own licence, in its own folder, loaded per level

**Status.** Proposed on 2026-12-13 with the learning-path pitch.

**Context.**
- Going from zero to N1 needs about 8,300 words and 2,200 kanji. The standard lists are Jonathan Waller's (CC BY); the version
  linked to JMdict is CC BY-SA 4.0, and KANJIDIC2, the source for kanji readings, is CC BY-SA 4.0 with an app-specific
  attribution rule (a screen of its own).
- The repo is proprietary ("Property of Pingo Concursos"), and the app is web plus an Android shell, where the first load matters.

**Decision.**
- A script in `scripts/` generates one JSON per JLPT level and kind (`vocab`, `kanji`) from the source files, which are kept with
  their licences in `scripts/sources/`. The output goes to `artifacts/koto/src/data/open/`, which holds nothing hand-written
  except its `LICENSE.md`. Generated files are never edited by hand: the fix goes in the source, an override table or the gloss
  file, and the script runs again.
- The generated files, and the pt-BR glosses written for Koto that are stored with them, are CC BY-SA 4.0. The app's code and
  its original lessons stay under the repo's licence.
- Every source is credited on `/creditos`, linked from the footer and from every screen that shows the data. KanjiVG, already
  used for stroke order, is credited there too.
- The app imports a level's files with a dynamic `import()`, so each level is its own chunk and is fetched only when opened.
  The Android shell bundles every chunk, so offline keeps working.

**Rules out.**
- Copying text from sources without a licence (the Cure Dolly transcript is a reference and an external link only).
- Mixing generated and hand-written data in one file, which would blur what the ShareAlike covers.
- Shipping all levels in the main bundle.

### D9 — Interface language: pt-BR first, English typed against it

**Status.** Proposed on 2026-12-10 on branch `claude/koto-english-ui` (slice 7). It holds once the owner merges that branch.

**Context.**
- The play-app pitch takes Koto to Play outside Brazil, which needs an English interface.
- Until now the product rule (CLAUDE.md, "On `language`") said the UI copy and the learning content are pt-BR, and that translating them is a regression.
- The site is prerendered in pt-BR for Google and the AdSense review (`scripts/prerender.mjs`), and that HTML must stay pt-BR.

**Decision.**
- The interface speaks pt-BR and English. The strings live in `src/strings/<locale>/<namespace>.ts`. pt-BR is the source, and the English catalogue is typed as `typeof` it, so a missing or extra key fails `tsc`. `build` now runs `tsc` first, so it fails the build too.
- The locale is the saved preference (Settings → Idioma: Automático, Português (Brasil), English), and it starts as Português (Brasil). English is something the visitor picks, never something the device decides on its own: Googlebot and the AdSense crawler run with an English device, and following it would show them an English page while the site is reviewed and indexed in pt-BR. Under "Automático", chosen by hand, it is the first device language that is Portuguese or English, and any other language falls back to pt-BR (`strings/locale.ts`, `pickLocale`). It is read in `main.tsx` and held by `contexts/LocaleContext.tsx`.
- Learning content carries both languages:
  - `meaningPt` and `meaningEn` on kana examples, kana words, kanji and vocabulary;
  - the mock exams use `LocalizedText` per field, and a Japanese answer option is written once with `sameInEveryLocale`.
- The prerender always renders pt-BR. The browser mounts with `createRoot`, not `hydrateRoot`, so an English visitor gets the pt-BR static page replaced by the English render once the script runs. There is no hydration to mismatch; the cost is a moment of Portuguese before the app loads.
- Editorial and legal content stays pt-BR: the `/guias` articles, the hub guides, About, Privacy, Terms and the API's error strings. The hub guides speak to Brazilians, so the English interface hides them instead of mixing languages.
- Routes keep their Portuguese paths (`/kana/treinar`).
- No i18n library: two locales and typed objects need none, and it adds no dependency.

**Rules out.**
- Per-locale routes (`/en/...`), English static HTML and `hreflang`: the site's search presence stays pt-BR.
- An i18n library (i18next, FormatJS) until a third locale or ICU plural rules make one worth it.
- Translating the guides and the legal pages as part of the interface. Each is content work with its own review.

### D8 — Sites stay on free hosts and go into AdSense as they are

**Context.**
- Koto's site lives only at `koto-by-pingo.pages.dev`, and nothing is to be spent.
- AdSense accepts as a site any subdomain on a platform in the public suffix list, and `pages.dev` is on that list.

**Decision.**
- Koto's site is added to AdSense as `koto-by-pingo.pages.dev`.
- The questions site is an Expo static export on Pages, with one pre-rendered page per ENEM question, under the 20,000-file free limit.

**Rules out.**
- Buying a domain before AdSense has said no to `pages.dev`.
- Server-side rendering for the questions site.

### D7 — No accounts in the first app releases

**Context.**
- Clerk production instances need "a domain you own", Expo apps included, and both products run on Clerk development instances.
- The questions app grades answers only for signed-in users (`POST /api/attempts` is behind `requireAuth`).

**Decision.**
- Both v1 apps ship with sign-in hidden and everything kept on the device.
- The questions Worker gains an anonymous way to grade an answer.
- Accounts and sync come back as their own slice once a production domain is chosen, preferably a subdomain of a domain already owned, if Clerk accepts it.

**Rules out.** Shipping a Clerk development instance in a store build.

### D6 — "No ads" is one Play one-time product, checked on the device

**Context.**
- Play requires Play Billing for "an ad-free version of an app".
- RevenueCat is free under US$2,500 of monthly tracked revenue, but it adds an account, and its current SDKs need React Native 0.88 or Capacitor 8+.

**Decision.**
- Each app sells a one-time product `remove_ads`, priced around R$ 9,90.
- The app acknowledges the purchase and restores it on start by querying Play.
- The libraries are `expo-iap` in the questions app and `capacitor-plugin-cdv-purchase` in Koto.
- There is no server-side validation and no ad-free tier on the web.

**Rules out.** Subscriptions, RevenueCat, and Stripe on the sites.

### D5 — Koto's Android shell is Capacitor 8.6, not 9

**Context.** `capacitor-plugin-cdv-purchase` 13.20.0 declares `@capacitor/core ^6 || ^7 || ^8`. Capacitor 8.6.3 shipped on 2026-11-25. AdMob 8.5.1 and local-notifications 8.3.1 both exist on the 8 line.

**Decision.**
- The shell uses Capacitor 8.6 with `@capacitor-community/admob` 8.5 and `@capacitor/local-notifications` 8.3.
- The build runs on GitHub Actions, which is free on this public repo, because this Mac has no JDK or Android SDK.

**Rules out.** The 9.x versions named in `docs/pitches/play-app.md` until the billing plugin supports 9.

### D4 — The questions app moves to Expo SDK 57 before ads

**Context.**
- `react-native-google-mobile-ads` 17.5 needs React Native ≥ 0.86, and the app runs SDK 54 (RN 0.81.5).
- The QI app ships `react-native-google-mobile-ads` ^16.4 on SDK 57 and is live on Play.

**Decision.** Upgrade to SDK 57 and copy the QI app's AdMob setup, including its Kotlin-metadata config plugin.

**Rules out.** SDK 58 for now: nothing in the house has shipped on it yet.

### D3 — The questions app goes first, as an ENEM-only listing; CNH is its second

**Context.**
- The bank holds every ENEM from 2009 to 2024 (3,830 questions), which the gov.br footer licenses under CC BY-ND 3.0.
- It holds only 3,584 questions from 62 public-service exams and 2,300 from vestibulares, all scraped from sites whose terms forbid it.
- Play newcomers get a median of 1,388 installs/month for ENEM against 210 for generalist concursos, and ENEM search interest climbs from February.
- CONTRAN 1.020/2025 makes the SENATRAN *Banco Nacional de Questões* public: 1,500 items, each with an official explanation, and the pool the theory exam draws from.

**Decision.**
- The first Play listing is ENEM only. Items are shown unaltered and credited "Fonte: Inep — ENEM <ano>", with no INEP or ENEM logo (Portaria Inep 591/2026, art. 10).
- Vestibular and concursos stay in the D1 and out of the app.
- CNH is the second listing: an `APP_VARIANT` of the same codebase, fed from the official bank. It replaces the 441 unofficial DETRAN questions.
- Koto's shell and the CNH extraction are built during the ENEM closed test.

**Rules out.**
- A generalist "concursos" listing.
- Scraping more concursos.
- Showing scraped content in a store app.

### D2 — Koto stays a web app wrapped for Android

**Context.**
- Expo DOM components migrate "on a per-component basis" and render SPA-only. Their deep links do not reconcile with Expo Router.
- Rewriting Koto in React Native means rewriting seven kana modes, vocabulary, kanji and mock exams.

**Decision.** Koto keeps its DOM UI. Android gets it through Capacitor, with the ports above.

**Rules out.**
- An Expo rewrite of Koto.
- Embedding Koto in the questions app.

### D1 — Two repos, one per product

**Context.**
- The products use different UI runtimes: React DOM and React Native.
- What they could share is a JWT check, prose rules and a boolean.
- Expo does not support two React Native versions in one workspace.
- Koto's workspace enforces `minimumReleaseAge: 1440` on pnpm, and `concursos-app` uses npm.

**Decision.**
- `koto-by-pingo` and `concursos-app` stay separate.
- More verticals on the question engine (CNH first) become **app variants** of `concursos-app`: one codebase, several package names through Expo's `APP_VARIANT`, not new repos.

**Rules out.** A `pingo` monorepo, until two products share code that is more than a convention.
