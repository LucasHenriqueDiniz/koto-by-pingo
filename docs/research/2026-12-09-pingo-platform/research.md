---
tags: [research, area/platform, pingo-platform]
status: active
decided: 2026-12-09
---

# How should Koto and the questions app each ship as a site and an Android app, with ads and a paid no-ads option, at zero spend?

> Verdict:
> - Keep **two repos, one per product**; each ships a site and an Android app from its own code.
> - The questions app goes first, **as an ENEM app**: the bank is a complete ENEM 2009–2024 under a CC BY-ND licence, and the Expo app already runs against it. CNH, from the official SENATRAN bank, is its second listing.
> - Koto's Capacitor shell is built while the questions app sits in its 14-day closed test.
> - Ads come from AdMob in the apps and AdSense on the sites.
> - "No ads" is a Play one-time product checked on the device, with no third-party service and no account.

## What was blocking

The owner has two products and wants a site and an app of each, with ads plus a cheap ad-free purchase. He also asked whether they belong in one repo. The constraints:

- nothing is spent: no paid tooling, no ads budget;
- no social media, no Reddit;
- a personal Play account that already shipped one app (the QI test).

Four things were unknown:
- what the questions bank really holds;
- whether one stack could serve both products;
- what the store and billing rules force;
- which product earns the first month of work.

## Findings

### 1. The "concursos" bank is, in practice, an ENEM bank (measured)

Read-only queries against the live D1 (`concursos-app-spike`). Details: `question-bank-2026-12-09.md`.

- 10,155 questions; 10,154 have a correct option and **0 have an explanation**.
- **ENEM**: 3,830 questions, i.e. 179–185 per year for 2009–2024, which is every ENEM of those years (one edition has 180).
- **Concurso / others**: 3,584 questions from 62 exams. That is a thin sample of public-service exams, not a concursos bank.
- **Vestibular**: 2,300 questions. **DETRAN**: 441 questions from unofficial "Simulado DETRAN <UF>" sets.
- 1,251 questions (12%) lost an image (`src="#"`), 666 of them ENEM. The hole is upstream: the public `yunger7/enem-api` dataset the import reads serves `broken-image.svg` for them (`fetches/enem-api-dataset.md`).
- The `concursos` table (open notices, salaries, dates) is **empty**, and there are 0 users and 0 attempts.

### 2. Demand per vertical (measured)

**Play newcomers.** Apps released since 2025-01 that reach a vertical's top 10. Median installs/month counts apps three months or older. Details: `play-newcomers-2026-12-09.md`.

| vertical | newcomers | median installs/month | strongest newcomer |
|---|---|---|---|
| ENEM | 8 | **1,388** | MEC ENEM 68,592/month; respostaCerta 13,191/month |
| Japanese (pt queries, global installs) | 15 | 1,369 | — |
| CNH / DETRAN | 13 | 1,062 | — |
| Vestibular | 7 | 368 | Questiva: ENEM e Vestibular 4,969/month |
| Concursos (generalist) | 14 | **210** | — |

**Search interest in Brazil.** Monthly averages over five years, Google Trends. Details: `search-interest-by-month-2026-12-09.md`.

| term | Jan | Mar | Jun | Sep | Nov | Dec |
|---|---|---|---|---|---|---|
| questões enem | 6.6 | 17.0 | 17.6 | 20.2 | 48.3 | 6.6 |
| simulado detran | 37.8 | 39.2 | 37.4 | 37.8 | 30.7 | 28.7 |
| aprender japonês | 0.3 | 0.1 | 0.2 | 0.3 | 0.0 | 0.2 |

Reading:
- ENEM study demand climbs from February and peaks at the exam in November. Today, December 9, is the trough, so a release in February catches the climb.
- Japanese in Portuguese is two orders of magnitude smaller than ENEM. Koto's market is the English one, as `docs/research/2026-12-09-koto-play-app/` already found.

### 3. What each product already has

| | Koto | Questions app (`concursos-app`) |
|---|---|---|
| UI runtime | React DOM (Vite, Radix/shadcn, Wouter) | React Native (Expo SDK 54, expo-router 6, RN 0.81.5) |
| site | live at `koto-by-pingo.pages.dev`, not in AdSense or Search Console | none deployed; `web.output: "static"` already set |
| app | none | screens done, reading the live Worker; never built for a store |
| backend | Worker `koto-by-pingo` + D1 `koto_by_pingo` | Worker `concursos-app-spike` + D1 of the same name, 10,155 questions |
| auth | Clerk **development** instance | Clerk **development** instance ("Concursos") |
| ads / billing | AdSense placeholders only | none; a `premium` screen promises offline, unlimited questions, timed exams |
| build pipeline | none; this Mac has no JDK or Android SDK | EAS, proven by the QI app (SDK 57, AdMob, on Play) |

**One blocker found in the questions app.** Grading an answer is `POST /api/attempts`, which sits behind `requireAuth`. The correct option is never sent to the client. So **an anonymous user cannot see whether they got a question right**, and an app that cannot log in cannot grade anything (see finding 6).

### 4. One stack for both was examined and rejected

- **Expo DOM components.** They "enable incremental migration ... on a per-component basis". They render SPA-only "(no SSR or SSG)". Props must be serializable, and each change "re-render[s] the entire React tree". Deep links "do not currently support full reconciliation with Expo Router", and "You cannot add native views to DOM components". Running all of Koto (its own Wouter router, localStorage, AdMob) inside one DOM component is undocumented. Source: `fetches/expo-dom-components.md`.
- **Monorepo.** "Expo configures Metro automatically for monorepos", and "From SDK 54, Expo supports isolated dependencies". But "Duplicate React Native versions in a single monorepo are not supported". Vite is not mentioned. Source: `fetches/expo-monorepos.md`.

What the two products could share is small:
- the Clerk-JWT check in the Worker, which `concursos-app` already copied from Koto;
- the ad-placement rules, which are prose;
- one boolean entitlement.

The UI cannot be shared without rewriting one product in the other's runtime.

### 5. Billing: what is forced and what works at zero cost

**Play policy.**
- An ad-free version sold inside the app must use Play Billing: "app functionality or content (such as an ad-free version of an app…)" (`fetches/billing-play-payments-policy.md`).
- It is a one-time product. A non-consumable is a one-time product that the app acknowledges; unacknowledged purchases "are refunded after 3 days" (`fetches/billing-play-one-time-products.md`, `fetches/billing-android-integrate-purchases.md`).
- The service fee is 15% on the first US$1M for enrolled developers. Enrolment needs a payments profile and an Account Group (`fetches/billing-play-service-fees.md`, `fetches/billing-play-15-percent-tier-enrollment.md`).

**Library compatibility, read from the npm registry on 2026-12-09:**

| library | version | needs | fits |
|---|---|---|---|
| `react-native-google-mobile-ads` | 17.5.0 | `react-native >=0.86.0` | not SDK 54 (RN 0.81.5); the QI app runs `^16.4.0` on SDK 57 |
| `expo-iap` | 6.7.2 | Play Billing 9.1.0; dev build, not Expo Go | the questions app |
| `react-native-purchases` (RevenueCat) | 12.1.0 | `react-native >=0.88.0` | only SDK 58; also needs an account |
| `@capacitor-community/admob` | 9.0.0 / 8.5.1 | 9.x needs `@capacitor/core >=9` | either line |
| `capacitor-plugin-cdv-purchase` | 13.20.0 | `@capacitor/core ^6 \|\| ^7 \|\| ^8` | **Capacitor 8 only** |
| `@revenuecat/purchases-capacitor` | 15.1.0 | `@capacitor/core >=8` | either line, but needs an account |
| `@capacitor/core` | 9.1.1 latest; 8.6.3 released 2026-11-25 | — | 8.x is maintained |

So Koto's shell should sit on **Capacitor 8.6**, not the 9.1 the Koto pitch named. That is the only line where AdMob, local notifications and a no-account billing plugin all fit.

RevenueCat is free up to US$2,500 of monthly tracked revenue (`fetches/billing-revenuecat-pricing.md`). It is not needed for one non-consumable, and it would add an account and a third party.

### 6. Free tiers and gates

| item | limit | source |
|---|---|---|
| Expo Build (EAS) Free | "15 Android and 15 iOS builds" a month, low-priority queue, "90+ minutes" waits at peaks, 45-minute timeout | `fetches/expo-pricing.md`, `fetches/expo-billing-faq.md` |
| Workers Free | 100,000 requests/day, 10 ms CPU | `fetches/limits-cloudflare-workers-limits.md` |
| D1 Free | 5 million rows read/day, 100,000 rows written/day, 5 GB | `fetches/limits-cloudflare-d1-pricing.md` |
| Pages Free | 20,000 files per site, 500 builds/month | `fetches/limits-cloudflare-pages.md` |
| Clerk Hobby | 50,000 retained users per app | `fetches/limits-clerk-pricing.md` |
| **Clerk production** | "You will need to have a domain you own", and for Expo: "Clerk still requires a domain for production instances" | `fetches/limits-clerk-production-domain.md`, `fetches/limits-clerk-production-domain-expo.md` |
| **AdSense** | a site can be a subdomain "on platforms that are already part of the public suffix list"; `pages.dev` is on it (line 12867) | `fetches/adsense-site-management-subdomains.md`, `fetches/psl-pages-dev.md` |
| **Play, personal account** | "a closed test for their app with a minimum of 12 testers ... opted in continuously for at least 14 days", then a review of "seven days or less" | `fetches/play-testing-requirements-personal.md` |

**Accounts need a domain.** Both Clerk setups are development instances. A store app with login therefore needs a domain the owner controls, and the cheapest path is one he already owns. Shipping v1 **without accounts** costs nothing and loses nothing: Koto is anonymous-first by design. The questions app only needs grading opened up (finding 3) and its favourites and history kept on the device.

**The closed test is per app** (inference, see the fetch). Each new Play app costs 12 testers for 14 days. The QI app already cleared this once, so the same tester list can be reused. A third or fourth app multiplies this cost, and it is the real limit on how many apps one person ships.

### 7. Content rights (not legal advice)

**ENEM: licensed, with conditions.**
- The gov.br footer, which INEP's pages carry, says: "Todo o conteúdo deste site está publicado sob a licença Creative Commons Atribuição-SemDerivações 3.0 Não Adaptada" (`fetches/content-govbr-termos-de-uso.md`, `fetches/content-inep-enem-provas-e-gabaritos.md`).
- That licence allows sharing "for any purpose, even commercially" and forbids distributing modified material. It also says "Merely changing the format never creates a derivative" (`fetches/content-creativecommons-by-nd-3-0-deed.md`).
- **INEP Portaria 591/2026** (19 Nov 2026), read through a secondary mirror because the DOU did not load:
  - art. 9 allows "trechos ou itens isolados [...] nos limites legais do direito de citação";
  - art. 10 forbids associating them with INEP's visual identity "de modo a sugerir oficialidade";
  - art. 6 allows "preparatório para" phrasing (`fetches/content-atlaspublico-portaria-inep-591-2026.md`).
- Consequences:
  - items are shown unaltered, credited "Fonte: Inep — ENEM <ano>";
  - no INEP or ENEM logo, and nothing that looks official;
  - explanations, when they come, sit beside the item, never edited into it.

**CNH: an official public bank, with explanations.**
- CONTRAN Resolução 1.020/2025, art. 33: "As questões que compõem os exames teóricos serão extraídas do Banco Nacional de Questões". § 6º: "O Banco Nacional de Questões estará disponível para a sociedade" (`fetches/content-contran-resolucao-1020-2025.md`).
- The SENATRAN *Banco Nacional de Questões* v1.0 is 313 pages with 1,500 items. Every item carries difficulty, the correct option and an official "Comentário"; sign items name the sign code, e.g. "Código da placa: A-33a" (`fetches/content-senatran-banco-nacional-de-questoes-v1.md`).
- It has no licence notice, and the copy read is a third-party mirror. Whether the resolution was suspended by a court was not checked.
- The 441 DETRAN questions in the D1 are unofficial "simulados" and should be **replaced**, not kept.

**Vestibular and concursos: the weakest ground.**
- No licence was found. FGV, VUNESP and FUNDATEC are private bodies.
- The one decision read (TJSP Ap. 1112376-68.2021, 2024, by majority) held exam questions lack originality. It concerned a private certification exam and binds no one (`fetches/content-tjsp-noticia-questoes-exame-certificacao.md`).
- These questions were **scraped**. PCI's terms forbid "fazer raspagem (scraping) ou coleta automatizada em massa" and "criar uma base de dados concorrente" (`fetches/content-pciconcursos-termos-de-uso.md`), and QConcursos's terms page returned 403.

Risk, from safest to riskiest (inference): **CNH official bank < ENEM < concursos < vestibular**.

## Verdict

| decision | why |
|---|---|
| Two repos, one per product, no monorepo | different UI runtimes; little to share; Expo forbids two RN versions in one workspace |
| Questions app first, as an **ENEM-only** listing; vestibular and concursos stay in the D1 but out of the app | complete, licensed ENEM bank in hand; ENEM newcomers 1,388/month vs. concursos 210; app and pipeline mostly exist; February is the start of the study season; the other two are scraped |
| **CNH** is the second listing of the same codebase (an app variant), built from the official SENATRAN bank | 1,500 items with official explanations, the exact pool the exam draws from; search interest flat all year and about twice ENEM's; newcomers 1,062/month |
| Upgrade the questions app to Expo SDK 57 | the AdMob library needs RN ≥ 0.86, and SDK 57 is what the QI app ships on Play today |
| Koto's app on Capacitor **8.6** | the only line where AdMob, notifications and a no-account billing plugin all fit |
| Koto built while the questions app sits in its 14-day closed test | the closed-test wait is idle time otherwise |
| AdMob in apps, AdSense on sites, "no ads" = Play one-time product checked on the device | Play forces Billing for ad-free; one non-consumable needs no server or third party |
| No accounts in v1 apps | Clerk production needs an owned domain; both products work anonymously once grading is open |
| Sites: Koto on `pages.dev` into AdSense; questions site = Expo static export on Pages, one page per ENEM question | `pages.dev` is addable; static export renders "HTML files for each route"; about 3,200 pages fit under 20,000 files |

## What this does not establish

- **Store installs.** No install, retention or revenue figure here is ours. Every number is a market comparison until Play Console and AdMob report.
- **Whether `koto-by-pingo.pages.dev` would be approved by AdSense.** It is addable; approval is a separate review.
- **Whether the closed test is per account or per app.** The page frames it per app, and the second app's Dashboard will show it.
- **Whether Expo Build can build a Capacitor project.** The intro says "any native project", while the limitations page says "any React Native project"; unverified. Koto's plan builds on GitHub Actions instead (public repo).
- **Whether the 15% fee tier needs enrolment for Brazilian buyers specifically.** Brazil is not named on the fee page.
- **Whether Clerk accepts a subdomain of a domain already owned** (e.g. one of the owner's existing domains) as a production domain. Not read.
- **Explanations.** ENEM has none, and how much competitors win on them was not measured.
- **Whether CONTRAN 1.020/2025 is in force** today, and whether the SENATRAN bank has moved past v1.0. The official channel needs a login.
- **Whether splitting an ENEM booklet into single items counts as a derivative** under CC BY-ND 3.0. The deed's "changing the format" line suggests not; the legal code was not read.

## Sources

- [Expo — DOM components](https://docs.expo.dev/guides/dom-components/) — `fetches/expo-dom-components.md` — per-component migration, no SSR, router limits
- [Expo — Monorepos](https://docs.expo.dev/guides/monorepos/) — `fetches/expo-monorepos.md` — auto Metro config, isolated deps from SDK 54, no duplicate RN
- [Expo — Static rendering](https://docs.expo.dev/router/web/static-rendering/) — `fetches/expo-static-rendering.md`, `fetches/expo-static-rendering-sdk54-source.md` — one HTML per route, `generateStaticParams`
- [Expo — Multiple app variants](https://docs.expo.dev/tutorial/eas/multiple-app-variants/) — `fetches/expo-multiple-app-variants.md` — one codebase, several package names
- [Expo pricing](https://expo.dev/pricing) — `fetches/expo-pricing.md`, `fetches/expo-billing-faq.md`, `fetches/expo-billing-plans.md`, `fetches/expo-billing-usage-based-pricing.md` — 15 Android builds/month free
- Expo SDK and release state — `fetches/expo-sdk-reference.md`, `fetches/expo-npm-dist-tags.md`, `fetches/expo-github-releases.md`, `fetches/expo-changelog-sdk-52.md` — SDK 58 current
- Expo Build scope — `fetches/expo-build-introduction.md`, `fetches/expo-build-limitations.md`, `fetches/expo-android-build-process.md`, `fetches/expo-custom-builds-get-started.md`
- [Play — Payments policy](https://support.google.com/googleplay/android-developer/answer/9858738?hl=en) — `fetches/billing-play-payments-policy.md` — ad-free version must use Play Billing
- [Play — One-time products](https://support.google.com/googleplay/android-developer/answer/16430488?hl=en) — `fetches/billing-play-one-time-products.md`, `fetches/billing-android-integrate-purchases.md`
- [Play — Service fees](https://support.google.com/googleplay/android-developer/answer/112622?hl=en) — `fetches/billing-play-service-fees.md`, `fetches/billing-play-15-percent-tier-enrollment.md`
- Play Billing Library — `fetches/billing-android-pbl-release-notes.md`, `fetches/billing-android-pbl-deprecation.md` — v8 minimum, 9.2.1 current
- Billing libraries on npm — `fetches/billing-npm-*.md`, `fetches/billing-jsdelivr-*.md`, `fetches/billing-revenuecat-*-install.md`
- [RevenueCat pricing](https://www.revenuecat.com/pricing/) — `fetches/billing-revenuecat-pricing.md`
- Play ads, families, AdMob policies — `fetches/billing-play-ads-policy.md`, `fetches/billing-play-families-policies.md`, `fetches/billing-admob-policies.md` — nothing on "remove ads" beyond the Payments policy
- [Play — Testing requirements for personal accounts](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) — `fetches/play-testing-requirements-personal.md`
- [Play — Spam policy](https://support.google.com/googleplay/android-developer/answer/9899034?hl=en) — `fetches/play-spam-repetitive-content.md` — "consider creating a single app that aggregates all the content"
- [AdSense — Site management changes](https://support.google.com/adsense/answer/12170421?hl=en) — `fetches/adsense-site-management-subdomains.md`; counter-source `fetches/adsense-account-creation-url.md`
- [Public Suffix List](https://publicsuffix.org/list/public_suffix_list.dat) — `fetches/psl-pages-dev.md`
- Clerk — `fetches/limits-clerk-pricing.md`, `fetches/limits-clerk-production-domain.md`, `fetches/limits-clerk-production-domain-expo.md`, `fetches/limits-clerk-production-domain-vercel.md`, `fetches/limits-clerk-changing-domains.md`
- Cloudflare — `fetches/limits-cloudflare-workers-limits.md`, `fetches/limits-cloudflare-workers-pricing.md`, `fetches/limits-cloudflare-d1-limits.md`, `fetches/limits-cloudflare-d1-pricing.md`, `fetches/limits-cloudflare-pages.md`
- [yunger7/enem-api](https://github.com/yunger7/enem-api) — `fetches/enem-api-dataset.md`
- Content rights — `fetches/content-govbr-termos-de-uso.md`, `fetches/content-creativecommons-by-nd-3-0-deed.md`, `fetches/content-inep-enem-provas-e-gabaritos*.md`, `fetches/content-atlaspublico-portaria-inep-591-2026*.md`, `fetches/content-abmes-portaria-inep-591*.md`, `fetches/content-planalto-lei-9610-1998.md`, `fetches/content-tjsp-noticia-questoes-exame-certificacao.md`, `fetches/content-conjur-questoes-de-prova-tjsp.md`, `fetches/content-ids-tjsp-questoes-de-prova.md`
- CNH bank — [CONTRAN Res. 1.020/2025](https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf/@@display-file/file) `fetches/content-contran-resolucao-1020-2025.md`; SENATRAN bank v1.0 `fetches/content-senatran-banco-nacional-de-questoes-v1.md`; `fetches/content-detran-rs-biblioteca-banco-nacional-de-questoes.md`; `fetches/content-serpro-eadcnh-material-complementar.md`
- Source-site terms — `fetches/content-pciconcursos-termos-de-uso.md`, `fetches/content-pciconcursos-robots-txt.md`, `fetches/content-pciconcursos-politica-de-privacidade.md`
- Measured here — `question-bank-2026-12-09.md`, `play-newcomers-2026-12-09.md`, `search-interest-by-month-2026-12-09.md`
- Prior research — [[2026-12-09-koto-play-app]] (`docs/research/2026-12-09-koto-play-app/research.md`), `~/dev/pessoal/pesquisa-ideias-apps/research.md`
