---
tags: [fetch, pingo-platform]
source: https://docs.expo.dev/build-reference/limitations/
fetched: 2026-12-09
kind: primary
---

# Expo Build limitations

> Fetched 2026-12-09 · Expo's list of current Expo Build limitations (page `modificationDate: November 02, 2026`). Read for queue/pending limits and for how Expo scopes the service (React Native vs. any native project). Read in full via the Markdown twin.

## What it says

> "Expo Build is designed to work for any React Native project. However, it is good to be aware of certain limitations that we plan to address since they could prevent you from being able to use the service for your applications or might cause an inconvenience."

> "If your build takes longer to run than the maximum duration allowed for your plan, it will be canceled. See [Expo pricing](https://expo.dev/pricing#builds) for the build timeout included with each plan, which is subject to change."

> "## Maximum number of pending builds is 50 per platform per account
>
> If you have more than 50 builds pending for a platform, new builds will be rejected until the number of pending builds drops below the limit."

> "Expo Build supports monorepos managed with package managers supporting workspaces. However, third-party monorepo or workspaces tooling may not work as expected or require additional setup."

## What it does not say

- Note the scoping difference: this page says "any React Native project", while `expo-build-introduction.md` says "any native project, whether or not you use Expo and React Native". Neither names Capacitor.
