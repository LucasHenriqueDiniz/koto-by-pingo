---
tags: [fetch, pingo-platform]
source: https://docs.expo.dev/tutorial/eas/multiple-app-variants/
fetched: 2026-12-09
kind: primary
---

# Configure multiple app variants (Expo docs, EAS tutorial)

> Fetched 2026-12-09 · read to know whether one Expo codebase can be published as several Play apps (ENEM, CNH, Concursos), each with its own package name.

## What it says

> "Each variant requires a unique Android Application ID and iOS Bundle Identifier to enable simultaneous installations on one device."

> "In the root of your project, create a new file called app.config.js. In app.config.js, export a default function that takes config as its argument."

> "const IS_DEV = process.env.APP_VARIANT === 'development';"

> "We'll use getAppName() to assign dynamic name values for the app and getUniqueIdentifier() to differentiate android.package and ios.bundleIdentifier"

> "In eas.json, add the APP_VARIANT environment variable"

## What it does not say

- The tutorial's variants are development/preview/production of one product. Using the same mechanism for different *products* (different name, package, icon and content filter per Play listing) is an inference: the mechanism is the same dynamic `app.config.js` keyed on an env var set per `eas.json` build profile.
- Nothing about Play's policy on several similar apps from one developer. See `play-spam-repetitive-content.md`.
