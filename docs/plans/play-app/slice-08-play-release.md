---
status: doing
kanban: edbf2887-87be-4e8f-ade2-b79eeb27ccdd
due_date: 2026-12-31
---

# Slice 8 — Play listing, closed test, production

**Delivers**
- the Play listing in pt-BR and en, built around `hiragana`, `katakana`, `kana`, `jlpt n5` and `kanji n5`;
- screenshots, the Data safety form, and target audience 13+ (pitch question 6);
- `/privacidade` naming AdMob and Play Billing, and `/privacidade`, `/termos` and `/sobre` no longer describing sign-in and AdSense to someone reading them inside the app, which has neither;
- a release job that builds with the real AdMob ids from the Actions secrets `ADMOB_APP_ID` and `VITE_ADMOB_BANNER_UNIT` (slice 4, `docs/deploy.md`), and never hands them to a debug build;
- the Data safety form saying the app uses the advertising ID: play-services-ads puts `com.google.android.gms.permission.AD_ID` in the APK;
- a closed test, then production access.

**Ready since 2026-12-27:** the kit in `store/` (texts, images, answers to the Console's forms) and the release job (slice
10). The owner approved the two titles that day. Left for the owner: create the app in the Console, make the upload key, find the testers.

**Needs**
- Slices 3–7.
- **The Play Console accepts the package name `com.pingo.japones` before the first upload** (decision D13). If it is taken, the owner picks another, and it changes in the three places D13 lists. After that upload it never changes.
- **12 testers opted in for 14 continuous days.** Reuse the QI app's tester list. Testers can sit in several closed tests at once, so this runs alongside the questions app's test, not after it.

**Tests**
- The Play Console pre-launch report shows no crash.
- The closed-test release installs from the Play link on a tester's phone.
- The Production card on the Dashboard is either unlocked, or "Apply for production" opens after day 14. Record which: that answers pitch question 2.

**Done when** the app is live on Play in production and its store page loads at `https://play.google.com/store/apps/details?id=<package>`.
