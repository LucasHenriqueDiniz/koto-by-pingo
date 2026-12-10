---
tags: [fetch, pingo-platform]
source: https://docs.expo.dev/build-reference/android-builds/
fetched: 2026-12-09
kind: primary
---

# Android build process

> Fetched 2026-12-09 · Expo's reference for the exact steps an Android build runs on Expo Build (page `modificationDate: November 02, 2026`). Read to judge whether a Capacitor/Gradle project would fit the pipeline. Read via the Markdown twin.

## What it says

Remote steps (excerpt, numbered as on the page):

> "1.  Create a new Docker container for the build.
>     -   Every build gets its own fresh container with all build tools installed there (Java JDK, Android SDK, NDK, and so on)."

> "4.  Run the `eas-build-pre-install` script from **package.json** if defined.
> 5.  Run `npm install` in the project root (or `yarn install` if `yarn.lock` exists).
> 6.  Run `npx expo-doctor` to diagnose potential issues with your project configuration.
> 7.  Additional step for projects that use [Continuous Native Generation (CNG)](https://docs.expo.dev/workflow/continuous-native-generation.md): Run `npx expo prebuild` to generate **android** and **ios** directories."

> "12.  Run `./gradlew COMMAND` in the **android** directory inside your project.
>      -   `COMMAND` is the command defined in your **eas.json** at `builds.android.PROFILE_NAME.gradleCommand`. It defaults to `:app:bundleRelease` which produces the AAB (Android App Bundle)."

> "-   The artifact path can be configured in **eas.json** at `builds.android.PROFILE_NAME.applicationArchivePath`. It defaults to `android/app/build/outputs/**/*.{apk,aab}`."

> "Every time you want to build a new Android app binary, we validate that the project is set up correctly so we can seamlessly run the build process on our servers. This mainly applies to [existing React Native projects](https://docs.expo.dev/bare/overview.md), but similar steps are run when building projects that use Continuous Native Generation (CNG)."

> "In one of the remote steps, we inject the signing configuration into your **build.gradle**. Expo Build creates the **android/app/eas-build.gradle** file with the following contents:"

## What it does not say

- Whether step 6 (`npx expo-doctor`) fails or is skipped for a project without the `expo` package (e.g. Capacitor).
- Capacitor is not mentioned. Inference only: a Capacitor project also keeps its Gradle project in `android/` next to a `package.json`, so the documented step sequence (install → `./gradlew` in `android/` → upload `android/app/build/outputs/**`) maps onto it; this is not confirmed by the docs.
- The install step names only npm and Yarn, although other pages (eas.json reference, custom-build schema) mention pnpm detection.
