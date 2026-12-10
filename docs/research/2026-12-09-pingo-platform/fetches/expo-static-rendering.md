---
tags: [fetch, pingo-platform]
source: https://docs.expo.dev/router/web/static-rendering/
fetched: 2026-12-09
kind: primary
---

# Static rendering

> Fetched 2026-12-09 · Expo Router's official static-rendering guide (page `modificationDate: November 02, 2026`; documents SDK 58, with "In SDK 58 and later" / "In SDK 57 and earlier" notes). The old URL `/router/reference/static-rendering/` 301-redirects here. Read to know whether Concursos (`web.output: "static"`) gets one pre-rendered, SEO-indexable HTML file per route. Read via the Markdown twin.

## What it says

> "To enable Search Engine Optimization (SEO) on the web you must statically render your app. This guide will walk you through the process of statically rendering your Expo Router app."

> "With static rendering, [data loaders](https://docs.expo.dev/router/web/data-loaders.md) are executed during the build process and their results are embedded in the output HTML files."

> ```json app.json
> {
>   "expo": {
>     ...
>     "web": {
>       "output": "static"
>     }
>   }
> }
> ```

> "This will create a **dist** directory with your statically rendered website."

> "With API routes disabled, this project can be deployed to almost every hosting service. Note that this is not a single-page application, nor does it contain a custom server API. This means dynamic routes (for example, **src/app/[id].tsx**) will not arbitrarily work. You may need to build a serverless function to handle dynamic routes."

> "The `static` output will generate HTML files for each route. This means dynamic routes (**src/app/[id].tsx**) will not work out of the box. You can generate known routes ahead of time using the `generateStaticParams` function."

> "// Return an array of params to generate static HTML files for.
> // Each entry in the array will be a new page."

> "This will output a file for each post in the **dist** directory. For example, if the `generateStaticParams` method returned `[{ id: "alpha" }, { id: "beta" }]`, the following files would be generated:" (then `dist/blog/alpha.html`, `dist/blog/beta.html`)

> "A server-only function evaluated at build-time in a Node.js environment by Expo CLI. This means it has access to `__dirname`, `process.cwd()`, `process.env`, and more. [...] It also cannot access native Expo APIs such as `expo-camera` or `expo-location`."

> "`generateStaticParams` cascades from nested parents down to children. The cascading parameters are passed to every dynamic child route that exports **generateStaticParams**."

Metadata (SEO tags):

> "In SDK 58 and later, export a `generateMetadata()` function from a route to include metadata in its generated HTML. Expo CLI resolves this function at build time for each static path."

> "Use `generateMetadata()` for metadata that must be present before JavaScript runs. The `<Head>` component from `expo-router/head` can update metadata after hydration, but its tags are not included in the initial static HTML. In SDK 57 and earlier, use `<Head>` for initial static metadata."

> "Rendering at request-time is not supported with `web.output: 'static'`. To render pages dynamically on each request, use [server rendering](https://docs.expo.dev/router/web/server-rendering.md) with `web.output: 'server'` instead."

> "**Note:** You don't need to add Single-Page Application styled redirects to your static hosting service. The static website is not a single-page application. It is a collection of static HTML files."

Hosting list includes "[Cloudflare Pages](https://pages.cloudflare.com/)" and "[Expo Hosting](https://docs.expo.dev/eas/hosting/introduction.md)".

## What it does not say

- Any limit on the number of pages / `generateStaticParams` entries, or how build time scales with thousands of pages.
- What happens at runtime for a param that `generateStaticParams` did not return, beyond "will not work out of the box".
- Sitemap / robots generation.
- This page is the current (SDK 58) guide. It does not show the SDK 54 behaviour Concursos runs; the only SDK-54-relevant line is that on SDK 57 and earlier `<Head>` provides the initial static metadata. That `generateStaticParams` exists in expo-router 6 / SDK 54 is not confirmed by this page; see `expo-static-rendering-sdk54-source.md` (the `sdk-54` docs source) for that.
