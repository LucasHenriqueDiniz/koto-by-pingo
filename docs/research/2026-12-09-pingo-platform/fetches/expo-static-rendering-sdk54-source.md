---
tags: [fetch, pingo-platform]
source: https://github.com/expo/expo/blob/sdk-54/docs/pages/router/reference/static-rendering.mdx
fetched: 2026-12-09
kind: primary
---

# Static Rendering (docs source on the expo/expo `sdk-54` branch)

> Fetched 2026-12-09 · the MDX source of the static-rendering guide as it stood on the `sdk-54` branch of github.com/expo/expo (read raw from raw.githubusercontent.com). Read because docs.expo.dev no longer serves SDK 54 pages (`/versions/v54.0.0/...` redirects to `latest`) and Concursos runs expo ~54.0.36 / expo-router ~6.0.24. Searched, not read end to end.

## What it says

> "To enable Search Engine Optimization (SEO) on the web you must statically render your app. This guide will walk you through the process of statically rendering your Expo Router app."

> "The `static` output will generate HTML files for each route. This means dynamic routes (**app/[id].tsx**) will not work out of the box. You can generate known routes ahead of time using the `generateStaticParams` function."

> "  // Each entry in the array will be a new page."

> "This will output a file for each post in the **dist** directory. For example, if the `generateStaticParams` method returned `[{ id: "alpha" }, { id: "beta" }]`, the following files would be generated:"

> "A server-only function evaluated at build-time in a Node.js environment by Expo CLI."

> "`generateStaticParams` cascades from nested parents down to children. The cascading parameters are passed to every dynamic child route that exports **generateStaticParams**."

> "You can add meta tags to your pages with the `<Head />` module from `expo-router`:"

> "The head elements can be updated dynamically using the same API. However, it's useful for SEO to have static head elements rendered ahead of time."

> "Rendering at request-time (SSR) is not supported in `web.output: 'static'`. This will likely be added in a future version of Expo Router."

## What it does not say

- Any limit on the number of generated pages.
- It is the docs source on a release branch, not a rendered, dated page; it reflects what the SDK 54 docs said, not a test of SDK 54 behaviour.
