---
status: todo
kanban: edbf2887-87be-4e8f-ade2-b79eeb27ccdd
---

# Slice 8 — Play listing, closed test, production

**Delivers**
- the Play listing in pt-BR and en, built around `hiragana`, `katakana`, `kana`, `jlpt n5` and `kanji n5`;
- screenshots, the Data safety form, and target audience 13+ (pitch question 6);
- `/privacidade` naming AdMob and Play Billing, and `/privacidade`, `/termos` and `/sobre` no longer describing sign-in and AdSense to someone reading them inside the app, which has neither;
- a closed test, then production access.

**Needs**
- Slices 3–7.
- **The Play Console accepts the package name `com.pingo.koto`, and the owner confirms it, before the first upload** (decision D10). If it is taken, use `com.pingoapps.koto`. It is written only in `artifacts/koto/capacitor.config.ts`: until that upload it changes with one line; after it, never.
- **12 testers opted in for 14 continuous days.** Reuse the QI app's tester list. Testers can sit in several closed tests at once, so this runs alongside the questions app's test, not after it.

**Tests**
- The Play Console pre-launch report shows no crash.
- The closed-test release installs from the Play link on a tester's phone.
- The Production card on the Dashboard is either unlocked, or "Apply for production" opens after day 14. Record which: that answers pitch question 2.

**Done when** the app is live on Play in production and its store page loads at `https://play.google.com/store/apps/details?id=<package>`.
