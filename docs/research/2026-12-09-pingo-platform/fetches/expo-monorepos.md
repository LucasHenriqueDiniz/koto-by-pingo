---
tags: [fetch, pingo-platform]
source: https://docs.expo.dev/guides/monorepos/
fetched: 2026-12-09
kind: primary
---

# Work with monorepos

> Fetched 2026-12-09 · Expo's official monorepo guide (page `modificationDate: November 17, 2026`; no single SDK label, version notes for SDK 52–55, and its example `package.json` pins `"expo": "~58.0.0"`, `"react": "19.3.0"`, `"react-native": "0.88"`, i.e. SDK 58). Read to know whether Koto (Vite) and Concursos (Expo) can share one pnpm workspace. Read via the Markdown twin.

## What it says

> "Expo has first-class support for monorepos managed with package managers supporting workspaces: [Bun](https://bun.sh/docs/install/workspaces), [npm](https://docs.npmjs.com/cli/using-npm/workspaces), [pnpm](https://pnpm.io/workspaces), and [Yarn](https://yarnpkg.com/features/workspaces) (v1 Classic and Berry). Expo automatically detects monorepos and configures new app projects added to a monorepo. The detection is based on the workspace configuration in your project."

> "Monorepos are not for every project. They're useful if multiple apps live in a single repository and share code, or can be helpful to colocate native modules with your app. The tradeoff is increased complexity when setting up and configuring tooling. Check whether your tools and libraries work well within a monorepo before setting one up."

> "#### Automatic Configuration (Migrating to SDK 52+)
>
> Expo configures Metro automatically for monorepos. You don't have to manually configure Metro when using monorepos if you use [`expo/metro-config`](https://docs.expo.dev/guides/customizing-metro.md)."

> "Before SDK 52, configuring a monorepo with Metro required two manual changes:"

> "For [pnpm](https://pnpm.io/workspaces), you'll have to create a [**pnpm-workspace.yaml**](https://pnpm.io/pnpm-workspace_yaml) instead:"

> "Before you create your app, you have to create the **apps** directory. This directory contains all separate apps or websites that belong to this monorepo."

> "Bun, npm, and pnpm support specifying workspace dependencies using `"workspace:*"` instead of `"*"`."

pnpm / isolated installs:

> "From **SDK 54**, Expo supports isolated dependencies and isolated installations.
> With **SDK 53**, disabling isolated dependencies is recommended, or you may encounter native build errors and dependency conflicts."

> "[Bun](https://bun.com/docs/install/isolated) and [pnpm](https://pnpm.io/settings#nodelinker) have first-class support for isolated installs. For pnpm, this is the default installation strategy unless it's disabled."

> "**Starting with SDK 54**, Expo supports isolated dependencies. Unfortunately, not all packages you install will work and some React Native libraries may cause build or resolution errors when used with isolated dependencies. If you encounter issues with isolated installations with [pnpm](https://pnpm.io/settings#nodelinker), switch to the **hoisted** installation strategy by changing the `nodeLinker` setting in a **pnpm-workspace.yaml** file in the root of your repository:"

> ```yaml pnpm-workspace.yaml
> nodeLinker: hoisted
> ```

Duplicates:

> "-   Duplicate React Native versions in a single monorepo are not supported
> -   Duplicate React versions in a single app will cause runtime errors
> -   Duplicate versions of Turbo and Expo modules may cause runtime or build errors"

> "From **SDK 54**, you can set `experiments.autolinkingModuleResolution` to `true` in your **app.json** to apply autolinking to Expo CLI and Metro bundler automatically. This will force dependencies that Metro resolves to match the native modules that [autolinking](https://docs.expo.dev/modules/autolinking.md) links for your native builds.
>
> From **SDK 55**, this is enabled automatically for apps in monorepos."

## What it does not say

- Nothing about Vite, Next.js or any non-Expo web app in the same workspace. The only hint is that `apps/` holds "all separate apps or websites". Whether a Vite app coexists cleanly is not settled here.
- Whether different React versions in *different* apps of the same monorepo are fine (it only says duplicates "in a single app" cause runtime errors). Inference: Koto (React 19 via Vite) and the Expo app can pin different React versions as long as each app resolves one copy.
- Whether two Expo apps on different SDKs (e.g. 54 and 58) can coexist. Inference from "Duplicate React Native versions in a single monorepo are not supported": no, all RN apps in one monorepo should share one RN version.
- `.npmrc` is not mentioned; the only pnpm setting shown lives in `pnpm-workspace.yaml`.
