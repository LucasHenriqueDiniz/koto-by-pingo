---
tags:
  - architecture
  - status/active
---

# Architecture — Pingo Japonês, and the Pingo platform around it

## The shape

Pingo is two products in two repos. Each product ships a **site** and an **Android app** from its own code:

| product | repo | site | Android app | backend |
|---|---|---|---|---|
| Pingo Japonês (until 2026-12-13 "Koto", D12) | `koto-by-pingo` (public) | Vite SPA on Pages, `japones.pingoestudos.com` | Capacitor 8 shell around the same build | Worker `koto-by-pingo` + D1 `koto_by_pingo` |
| Pingo questions apps (ENEM first, CNH second) | `concursos-app` (private) | Expo static web export on Pages | Expo native, built on Expo Build (EAS) | Worker `concursos-app-spike` + D1 of the same name |

`concursos-scrapper` feeds the questions D1 and ships nothing to users.

```
koto-by-pingo/
├── artifacts/koto/        the web app (React 19, Vite, Wouter); `build:android` bundles it for the app
│   ├── src/ports/         ads · reminders · speech · accounts — the only platform seams (pitch: play-app)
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

Koto talks to its platform through four ports. Each build has its own composition root, so the choice is made at build time, and the app's bundle has no Clerk and no AdSense in it:

| port | web adapter | Android adapter |
|---|---|---|
| `ads` | AdSense slot | AdMob banner behind UMP consent |
| `reminders` | none (no-op) | local notification |
| `speech` | recorded voices, over the Web Speech API | recorded voices, over the device TTS, through a Capacitor plugin |
| `accounts` | Clerk | none (D7) |

Since slice 4 (2026-12-16) the app has its own `ads` adapter, `src/adapters/android/ads.tsx`.

Where they live (slice 2 of plan play-app, 2026-12-09):

- `src/ports/{ads,reminders,speech,accounts}.ts` are the contracts; `src/ports/platform.ts` bundles them.
- `src/adapters/web/` holds the web set. The web `ads` adapter renders nothing until AdSense approves the site; the real ad unit goes there then. An empty placeholder box on every page read as a site under construction (AdSense audit, 2026-12-09).
- `main.tsx` is the site's composition root and `main.android.tsx` the app's (slice 3). Only they, and `entry-server.tsx` for the prerender, construct adapters. Components read the set through `usePlatform()` (`contexts/PlatformContext.tsx`), and pages show ads only through `<AdSlot>`.
- The `ads` port is a **component**, `Slot`, not the pitch's `showBanner(slot)` / `hideBanner()`. A web ad is an element inside the page, so the page has to say where it goes. The Android adapter's `Slot` renders nothing: AdMob's banner is a native view that cannot follow the page as it scrolls, so it is anchored to the bottom of the screen, above the tab bar, on a band that pads the page (`index.css`, `[data-ad-band]`). An `<AdSlot>` on the screen asks for it and its unmount lets go; on a drill route, or while a page marks a session as running, the slot asks for nothing, so a drill never has a banner beside its buttons (CLAUDE.md §4). The port's optional `Settings` component is the ads' rows in the settings (the age, and the way back to the consent choices), which only the Android adapter has.
- On its first start the app asks whether the person knows some Japanese (`adapters/android/LevelQuestion.tsx`) and opens the placement test or the path. The consent form and the age question are its children, so they wait for the answer.
- In the app, UMP's consent comes before AdMob starts; a test build makes UMP act as in the EEA so the form can be tested anywhere. The form and the age question open only outside a drill, by the banner's own rule: an answer from Google that arrives during one waits for the next screen (`turn.ts`), with no ad requested meanwhile, and a person who closes the app first gets it on the next start. The age is asked once after that (`app_settings.adsAgeGroup`): under 18 or no answer gets non-personalised ads only (`npa`), as Pingo ENEM does for Brazil's ECA Digital; nobody is kept out. The plugin has no equivalent of the teen treatment ENEM's React Native library sends, so `npa` is the whole of it. Test builds serve Google's test app and banner; a release gets the real ids from `ADMOB_APP_ID` and `VITE_ADMOB_BANNER_UNIT` (`docs/deploy.md`).
- The `reminders` port has an `available` flag, like `accounts`: the settings page offers the reminder only where it is true, so the site renders exactly what it did before the reminder existed. The Android adapter (slice 6) schedules one local notification a day, inexact from Android 12 and exact below it, where an exact alarm needs no permission; `main.android.tsx` tells it where a tap goes (`/kana/treinar`) and, on every start, puts the device back in line with the saved setting (`services/reminders/dailyReminder.ts`). The plugin declares `SCHEDULE_EXACT_ALARM` in its own manifest; the app's `AndroidManifest.xml` removes it and the Android workflow fails if it reaches the APK.
- What the app says or shows differently, with no port behind it, hangs from `isApp` of the platform: no footer, its own privacy page (`components/content/AppPrivacy.tsx`), and the words of `strings/app.ts`, which only `main.android.tsx` imports ("navegador" and "clique" are the site's). A test fails if a new string of the catalogues says one of them in the app.
- This diverges from the house layout (`ports/driven/`, `adapters/driven/<resource>/`) on purpose. These are the app's only driven ports, and the plan's checks name `adapters/web`.

The "no ads" entitlement is **not** a port. It is a property of the Android `ads` adapter: the adapter asks Play Billing whether `remove_ads` is owned, and if so it renders nothing. The web adapter never sells it.

## Decisions

Decisions D1–D8 were all made on 2026-12-09, from [[2026-12-09-pingo-platform]] (`docs/research/2026-12-09-pingo-platform/research.md`). D9 came with slice 7 of plan play-app. D10 came with slice 3 of plan learning-path. D12 is the rename; D11 is taken by the learning-path plan. D13 came with slice 3 of plan play-app.

Earlier decisions say "Koto" because that was the product's name when they were made; D12 does not rewrite them.

### D13 — The Android app is `com.pingo.japones`, "Pingo Japonês" on the phone

**Context.**
- The package name is permanent once an app is on Play (pitch `play-app`, question 7).
- Koto is one of several Pingo apps, and the owner wants their names to show it.
- Play does not ask for the domain behind a package name to be owned.

**Decision.** Made by the owner on 2026-12-13, after the rename (D12) reopened the choice of the day before.
- Package name: `com.pingo.japones`. Only the Play Console can say that it is free, so that is a condition of slice 8.
- Display name of the app: "Pingo Japonês", the product's name since D12.
- The Java package and the Gradle `namespace` are the same name. It is written in three places, `capacitor.config.ts` (`appId`), `android/app/build.gradle` (`namespace`) and the folder of `MainActivity.java`, which change together.
- No URL scheme yet: the app opens no links. Its name is chosen with the first one.

**Rules out.**
- `com.lhdiniz.koto` and `com.lhdiniz.pingo.koto`: the owner does not want their own name in it.
- `com.pingo.koto`, the choice of 2026-12-12: the product is no longer called Koto.

### D12 — Koto becomes "Pingo Japonês", at `japones.pingoestudos.com`

**Status.** Decided by the owner on 2026-12-13. It holds once the owner merges branch `chore/rename-pingo-japones`.

**Context.**
- "Koto" did not say what the app is. Pingo ENEM and Pingo CNH (`pingoestudos.com`) are one family, and a name in the same pattern says "Japanese, from Pingo".
- The family bought `pingoestudos.com` on 2026-12-13, so the site no longer has to live on `pages.dev` (D8).
- Nothing is on Google Play yet, so the name costs nothing to change now. After the first upload it would.

**Decision.**
- Everything a visitor sees says "Pingo Japonês": titles ("<topic> · Pingo Japonês"), meta and Open Graph tags, the wordmark, the footer, About, Terms, Privacy, Credits and in-app copy. The copyright names "Pingo Estudos", as the family site does, and the footer links Pingo ENEM and Pingo CNH.
- The canonical site is `https://japones.pingoestudos.com`, a custom domain on the existing Pages project. The sitemap, `robots.txt`, the canonical links and `og:url` name it. `koto-by-pingo.pages.dev` answers with a 301 to it, set up by the owner outside the repo.
- The contact address is the family's `suporte@pingoestudos.com`, replacing a placeholder on a domain that never existed.
- These keep "koto", because nobody outside sees them or because changing them needs its own migration: the repo, the Pages project and the Worker `koto-by-pingo`, the D1 `koto_by_pingo`, the Clerk application, the `@workspace/koto` package and `artifacts/koto/` folder, and the `koto:` localStorage prefix, which holds every visitor's progress. The Privacy page names that prefix, because it is what a visitor finds in the browser's storage.
- The Worker needed no change: it echoes any `Origin` (`cloudflare/api/cors.ts`).
- The Android shell (branch `feat/koto-android-shell`) takes the new name and host on its own branch. Its package name, `com.pingo.koto` there, is left open here: it is permanent after the first Play upload, so the owner settles it before then.

**Rules out.**
- A path on the family site (`pingoestudos.com/japones`): the owner chose the subdomain. It also keeps this deploy apart from the Expo export that serves `pingoestudos.com`.
- Renaming the storage prefix as part of the rename: without a migration step it would wipe the progress of every visitor who has no account.

### D10 — Generated dictionary data is CC BY-SA 4.0 and lives apart, in `data/open/`

**Status.** Proposed on 2026-12-13 with the JLPT lists (slice 3 of plan learning-path). It holds once the owner merges that branch.

**Context.**
- The JLPT word and kanji lists are built from JMdict and KANJIDIC2 (EDRDG, CC BY-SA 4.0), through Jonathan Waller's lists (CC BY) and stephenmk/yomitan-jlpt-vocab (CC BY-SA 4.0).
- ShareAlike means the files built from them carry the same licence. The rest of the repo is MIT, and lessons, mnemonics and guides are Koto's own.
- The EDRDG licence (https://www.edrdg.org/edrdg/licence.html) also asks for an acknowledgement on each screen that shows the data (§3) and a procedure that updates the data regularly (§4).

**Decision.**
- Everything derived from those sources is generated by `scripts/src/jlpt-data/build.ts` into `artifacts/koto/src/data/open/`, which has its own `LICENSE.md` (CC BY-SA 4.0). The pt-BR meanings written for Koto (`scripts/src/jlpt-data/glosses/`) are released under the same licence, since they ship inside those files.
- Nothing else goes in `data/open/`, and nothing in `data/open/` is edited by hand: change the generator or its inputs and run it again.
- The vendored inputs live in `scripts/sources/`, each folder with a `SOURCE.md` that names the source, version, licence and how to update it.
- `/creditos` lists every source with its licence and carries the EDRDG's sample acknowledgement with its links. Every page that shows the lists (`/vocabulario/jlpt/*`) has a short footer that names the EDRDG and links `/creditos`.
- The data is refreshed once a month, as `scripts/sources/README.md` describes.

**Rules out.**
- Mixing generated dictionary data into hand-written files such as `data/vocabulary.ts` or `data/kanji.ts`: their licence would become CC BY-SA too.
- Hand edits to the generated files, which the next run would undo.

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

**Status.** Superseded for Koto's address by D12 on 2026-12-13: the site moved to `japones.pingoestudos.com`.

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
