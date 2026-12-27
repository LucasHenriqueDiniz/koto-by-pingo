---
status: done
due_date: 2026-12-28
---

# Slice 9 — What stops the app from going to testers

![On the left, the exams page wider than the screen. On the right, the age question, which points to settings nobody can open](captures/2026-12-19-app-blockers.jpg)

Found in the screen audit of 2026-12-19, on the app build at 390x844. Paths are under `artifacts/koto/src/`.

**Done on 2026-12-27.** Items 1 and 2 were already in `main`. Found on the way and done too: the app called itself a
site in some texts, the strokes of the kanji needed the network, the back button left the page under an open dialog, and
the question before leaving a drill had an English button. Still open: the family's policy (item 3) has to name this app
before the listing links to it (`concursos-app`).

**Delivers**
1. **A way into the settings on a phone.** The only link to `/configuracoes` is in the desktop side menu (`components/layout/SideNav.tsx:34`), so the reminder, the theme, the language and the ad choices are out of reach, and the age question sends people there. A gear in `components/layout/TopBar.tsx`, on the app and on the phone site.
2. **The exams page fits the screen.** After the first finished exam it is 114 px too wide: `grid-template-columns: minmax(0, 1fr)` on `.pg-hub-main` (`index.css:1486`).
3. **A privacy page that is true for the app.** `pages/PrivacyPage.tsx` describes a browser, Clerk and AdSense. The app has AdMob, the age question and the reminder, and no sign-in. The family policy at <https://pingoestudos.com/privacidade> does not name `com.pingo.japones` either; that page lives in the `concursos-app` repo, so open the ticket there if it is the one Play will link to.
4. **No website footer in the app.** Every page ends in the site's 927 px footer (`components/layout/ResponsiveAppShell.tsx:72`). Before hiding it in the app build, give Kana, Kanji, the guides and the legal pages another way in.
5. **No dead switches.** The daily goal, romaji and sounds in `pages/SettingsPage.tsx:153,247,255` change nothing. Remove them, and the mention of a side menu (line 180).
6. **The age question in the app's own style**, with space between the buttons (`components/ui/alert-dialog.tsx:66`).

**Needs** PR #56 merged: it makes a page open at the top, and today a step tapped far down the path opens on the footer.

**Tests**
- The app's `build` and `build:android` pass; `scripts/android-smoke.mjs` stays green in the Android workflow.
- Seen on the app build at 390x844 and 360x640, light and dark, with and without progress: settings opened from the home, exams after a finished exam, the privacy page, the end of five pages.
- The desktop site looks the same, except where the list says otherwise.

**Done when** the six are done, with the pictures in the PR.
