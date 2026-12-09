---
tags: [fetch, pingo-platform]
source: https://docs.expo.dev/build-reference/build-with-monorepos/
fetched: 2026-12-09
kind: primary
---

# Set up Expo Build with a monorepo

> Fetched 2026-12-09 · Expo's short reference on running Expo Build inside a monorepo (page `modificationDate: November 02, 2026`). Read in full, because both Pingo apps may share one pnpm workspace.

## What it says

> "-   Run all EAS CLI commands from the root of the app directory. For example, if your project exists inside your git repository at **apps/my-app**, then run `eas build` from there.
> -   All files related to Expo Build, such as **eas.json** and **credentials.json**, should be in the root of the app directory. If you have multiple apps that use Expo Build in your monorepo, each app directory will have its own copy of these files."

> "-   If your project needs additional setup beyond what is provided, add a `postinstall` step to **package.json** in your project that builds all necessary dependencies in other workspaces."

## What it does not say

- pnpm-specific guidance, or anything about a non-Expo app in the same monorepo.
