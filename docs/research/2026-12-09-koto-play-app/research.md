---
tags: [research, area/mobile, koto-play-app]
status: active
decided: 2026-12-09
---

# Should Koto go to Google Play, and in which shell?

> Verdict: yes, as a kana + JLPT drill app in pt-BR **and English**, shipped inside a **Capacitor** shell rather than a TWA. Two things gate it: a Play Console account (US$ 25 one-time, if he has none) and, for a new personal account, a closed test with 12 testers.

Unblocks [[play-app]] (`docs/pitches/play-app.md`). The market numbers come from the owner's app-idea research of the same day,
`~/dev/pessoal/pesquisa-ideias-apps/research.md`, section "Rodada 2". That research is outside this repo; the parts this decision
rests on are copied here.

## What was blocking

Koto is a finished-looking web app with no distribution. `koto-by-pingo.pages.dev` is not in Search Console, so it has no measured
search traffic. The owner will not pay for ads or post on social media. The question was whether Play search can be the channel, and
what it costs to get the existing Vite build onto Play.

## Findings

### 1. New Japanese drill apps do get installs from Play (measured)

13 apps released since 2025-01-01 that sit in the top 10 for `hiragana`, `katakana`, `kanji`, `jlpt` or `aprender japonês`
(hl=pt_BR, gl=BR), all at least three months old, have a **median of 1,369 installs/month**. The best is 12,885/month. Full table:
`newcomers-japanese-2026-12-09.md`.

| app | released | installs | installs/month | monetisation |
|---|---|---:|---:|---|
| NihonGo: Hiragana e Katakana (solo dev) | 2025-07-07 | 219,044 | 12,885 | no ads, no IAP |
| Vocabulário Japonês: N5-N1 | 2025-04-13 | 243,677 | 12,184 | ads + IAP |
| Kana Pro: Hiragana & Katakana | 2026-03-28 | 82,814 | 10,352 | IAP |
| Kanji Blossom | 2025-07-29 | 73,717 | 4,607 | — |

There are Brazilian developers in this niche: "Hirakana: Hiragana e Kanji" by Mustache Game Studio (`goulart.felipe.hirakana`,
834,086 installs) and "Aprender japonês - iniciantes" by BNR Languages (4,767,662).

**Caveat:** these counts are global, and the leaders ship in many languages. Demand in Portuguese alone looks tiny. On Google Trends
(BR, 12 months), `aprender japonês` averages about 1, against 14 for `santo terço` and 53 for `simulado detran`. A pt-BR-only Koto should
not expect the median. English is what puts it in the market these numbers describe.

### 2. Duolingo teaches Japanese from Portuguese since April 2025 (secondary source)

Canaltech, 2025-04-30: Japanese, Korean and Mandarin became available "para todos os 28 idiomas configurados no app"
(`fetches/canaltech-duolingo-japanese-ptbr.md`). Another outlet says the new courses are mostly A1–A2. The room left is the room the
newcomers above occupy: drilling kana and kanji, and JLPT-style mocks. A full course is not that room.

### 3. TWA versus Capacitor versus an Expo rewrite

| | TWA (Bubblewrap) | Capacitor | Expo rewrite |
|---|---|---|---|
| where the code runs | in Chrome, loaded from the web (`fetches/chrome-twa-overview.md`) | the Vite build bundled in the APK | React Native |
| offline | only through a service worker, which Koto does not have | by construction | by construction |
| daily reminder | not covered by the TWA docs read; would need Web Push from a server | `@capacitor/local-notifications` 9.0.0 schedules locally, "without a server" (`fetches/capacitor-local-notifications-readme.md`) | expo-notifications |
| ads | AdSense is allowed: TWA is a "supported viewing frame" (`fetches/adsense-twa-viewing-frames.md`), but the only measured RPM is US$ 0.59 | AdMob through `@capacitor-community/admob` 9.0.0, which ships UMP consent (`fetches/capacitor-community-admob-readme.md`). A plain WebView is **not** a supported AdSense frame | AdMob |
| extra setup | web manifest + Digital Asset Links, and verification depends on the Play signing key (`fetches/chrome-twa-quick-start.md`) | Android project in the repo, JDK + Android SDK | a second UI codebase |
| reuses today's UI | fully | fully | no |

Capacitor wins on the two things a daily-habit app needs that a browser tab does not give: a reminder without a server, and working
in airplane mode. AdMob is also in reach, and its eCPM is above the AdSense RPM measured on the owner's sites. The TWA is cheaper to
start, but it would need a service worker *and* a push server to match.

Versions read on 2026-12-09: `@capacitor/core` 9.1.1, `@capacitor/local-notifications` 9.0.0, `@capacitor-community/admob` 9.0.0. The
admob plugin targets Capacitor 9 and Android API 26+. **Local notifications moved out of `ionic-team/capacitor-plugins`** into
`ionic-team/capacitor-local-notifications`. The old README path is 404, so older tutorials point at a dead path.

### 4. The Play gates (primary sources)

- **The account.** "There is a US$25 one-time registration fee", and Google "may require a valid government ID and a credit card"
  (`fetches/play-console-get-started-fee.md`). This conflicts with "não vou gastar nada" unless he already has an account.
  **He does** (answered 2026-12-09). It is the personal account "Amayacrab", already in production with the QI app since 2026-11-23, so there is no fee to pay.
- **The closed test.** Personal accounts created after 2023-11-13 must run "a closed test for their app with a minimum of 12 testers"
  for 14 days. The page does not say whether that is per app or once per account (market research,
  `policy-play-testing-personal-accounts.md`).
- **A wrapper of your own site is not spam.** The Spam policy bans a webview of a site only "without permission from the website owner"
  (`fetches/play-spam-webview.md`).
- **The mascot.** Play may override the declared target audience when an app has "imagery and terminology [...] that could be
  considered targeting children" (`fetches/play-families-target-audience.md`). A cartoon penguin is exactly that kind of imagery, and
  ads for a children's audience have stricter rules.
- **Target API.** New apps must target API 36 (market research, `policy-play-target-api.md`).

### 5. What the code has today (read 2026-12-09)

| area | state |
|---|---|
| kana | 104 entries, 7 training modes. Complete |
| kanji | 145 entries (100 N5, 45 N4) |
| vocabulary | 45 words, all N5. `CLAUDE.md` says "105 words (45 N5 + 60 N4)"; the file has 45 |
| mock exams | 2 minis (`jlpt-n5-mini`, `jlpt-n4-mini`), 12 questions in total |
| ads | `AdPlaceholder` is rendered in 14 places. Slots exist, nothing is served |
| audio | Web Speech API with a `ja` voice. Without one, it falls back to `translate.google.com/translate_tts?...&client=tw-ob`, an **undocumented endpoint** |
| offline | progress lives in localStorage. There is **no web manifest and no service worker**, so the app shell cannot load offline. `CLAUDE.md` says "Works fully offline after the first load"; nothing in the build caches the shell |
| language | no i18n layer. UI copy, routes (`/kana/treinar`) and content (`meaningPt`) are pt-BR only |
| auth | Clerk, optional |
| streak | a placeholder: the dashboard shows "Sequência: em breve". `CLAUDE.md` lists gamification as implemented |

## Verdict

Go, with Capacitor. *(Update, same day: the account and AdMob both exist. The open gate is whether Koto needs its own closed test.)* English is in scope from day one, and so are the reminder and offline use. v1 drops sign-in, and it drops the
undocumented TTS fallback. Before any code, he has to answer whether a Play account exists, and whether the closed test applies.

## What this does not establish

- **Whether the newcomers' installs were organic.** Play does not say.
- **How Play search ranks.** There is no primary source.
- **Whether Android WebView exposes a Japanese `speechSynthesis` voice** on a stock device. Not tested.
- **Whether localStorage in a Capacitor Android WebView survives** OS storage pressure. Not read.
- **Whether Clerk sign-in works inside a Capacitor WebView.** Not read, so v1 leaves it out.
- **Revenue.** US$ 20–325/month is an **estimate**. It applies the per-install revenue range of the couple-app model from the market
  research to 1,369 installs/month (pessimistic), and to ~4,200 (realistic: the geometric mean of the median and the best newcomer).
- **Whether a toolchain builds Capacitor 9 on this machine.** Nothing was installed.

## Sources

- [Trusted Web Activity overview](https://developer.chrome.com/docs/android/trusted-web-activity/overview) — `fetches/chrome-twa-overview.md` — TWA content comes from the web; the host app has no access to localStorage; Chrome 72+.
- [TWA quick start](https://developer.chrome.com/docs/android/trusted-web-activity/quick-start) — `fetches/chrome-twa-quick-start.md` — Bubblewrap reads a web manifest; Digital Asset Links depend on the signing key.
- [@capacitor/local-notifications](https://github.com/ionic-team/capacitor-local-notifications) — `fetches/capacitor-local-notifications-readme.md` — local scheduling without a server; Android 13 permission; 9.0.0; moved repo.
- [@capacitor-community/admob](https://github.com/capacitor-community/admob) — `fetches/capacitor-community-admob-readme.md` — AdMob + UMP in Capacitor 9, Android API 26+.
- [AdSense Program policies](https://support.google.com/adsense/answer/48182?hl=en) — `fetches/adsense-twa-viewing-frames.md` — TWA is a supported AdSense frame; a plain WebView is not.
- [Get started with Play Console](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en) — `fetches/play-console-get-started-fee.md` — US$ 25 one-time fee, ID and card.
- [Play Spam policy](https://support.google.com/googleplay/android-developer/answer/9899034?hl=en) — `fetches/play-spam-webview.md` — wrapping your own site is not spam.
- [Play Families policy](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en) — `fetches/play-families-target-audience.md` — imagery can change the target audience Play assigns.
- [Duolingo leva novos cursos de japonês... (Canaltech)](https://canaltech.com.br/apps/duolingo-leva-cursos-de-japones-coreano-e-mandarim-para-o-portugues-no-brasil/) — `fetches/canaltech-duolingo-japanese-ptbr.md` — Duolingo teaches Japanese from Portuguese since April 2025.
- Play search and app pages, scraped 2026-12-09 — `newcomers-japanese-2026-12-09.md` — the 1,369 installs/month median.
