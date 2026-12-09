---
tags: [fetch, pingo-platform]
source: https://docs.expo.dev/custom-builds/get-started/
fetched: 2026-12-09
kind: primary
---

# Get started with custom builds

> Fetched 2026-12-09 · Expo's guide to custom build configs (page `modificationDate: November 02, 2026`). Read because custom steps are the documented way to run arbitrary commands on Expo Build, which matters for a non-Expo (Capacitor) project. Read the first section only.

## What it says

> "Custom builds allow customizing the build process for your project by running commands before, during, or after the build process."

> "To get started, create directories and a file named **.eas/build/hello-world.yml** at the same level as **eas.json**. The location and name of both directories are important for Expo Build to identify that a project contains a custom build config."

> "In a real world scenario, you will call a [built-in function](https://docs.expo.dev/custom-builds/schema.md#built-in-eas-functions) to trigger the build."

## What it does not say

- Nothing about Capacitor or non-React-Native projects. That a custom build config could run `npx cap sync android` and Gradle is inference, not documented.
