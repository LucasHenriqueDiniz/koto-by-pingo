---
status: todo
due_date: 2026-12-28
---

# Slice 10 — The signed bundle for Play, built on GitHub Actions

Why: slices 3 and 8 leave the release job for later, and the closed test cannot open without it. This part is only the job; the Play listing stays in slice 8.

**Delivers**
- `.github/workflows/android-release.yml`, started by hand: `build:android`, then Gradle's `bundleRelease`, signed with the owner's upload key, and the AAB kept as an artifact of the run for 14 days. It uploads nothing to Play.
- A `release` signing config in `artifacts/koto/android/app/build.gradle` that reads the key from the environment. Without it, a release build fails with a message; it never falls back to the debug key.
- A `versionCode` that rises on its own. It is fixed at 1 today, and Play refuses a number it has seen. The run number is enough.
- A check of the finished AAB: package `com.pingo.japones`, target SDK 36 or above, the real AdMob app id in the manifest and the real banner unit in the JS. Test ids fail the job. `concursos-app` has a checker for its own bundles in `scripts/check-aab/`, which can be copied.
- The steps in `docs/deploy.md`.

**Needs, all from the owner, as Actions secrets and never in a chat or a commit**
- the upload keystore in base64, its two passwords and the alias. Write him the `keytool` command and the `gh secret set` commands, and say that a lost key means asking Play for a new one;
- `ADMOB_APP_ID` and `VITE_ADMOB_BANNER_UNIT` (`docs/deploy.md`).

Write and test everything that does not need them first, with a throwaway key made inside the run.

This repo is public: no secret in a log, and the job only runs on `workflow_dispatch`, never on a pull request.

**Done when** a run gives an AAB that passes the check and the owner has uploaded it to the internal test.
