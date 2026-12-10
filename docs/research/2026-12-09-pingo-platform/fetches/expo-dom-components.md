---
tags: [fetch, pingo-platform]
source: https://docs.expo.dev/guides/dom-components/
fetched: 2026-12-09
kind: primary
---

# Using React DOM in Expo native apps

> Fetched 2026-12-09 · Expo's official guide to `'use dom'` DOM components (page `modificationDate: November 17, 2026`; current default is SDK 56+, with notes for SDK 55 and earlier; the current SDK is 58, see `expo-sdk-reference.md`). Read to decide whether Koto's existing DOM UI (shadcn/Radix, Wouter, Tailwind) could run inside an Expo Android app. Read via the page's Markdown twin (`/guides/dom-components.md`).

## What it says

What they are for:

> "Expo offers a novel approach to work with modern web code directly in a native app via the `'use dom'` directive. This enables incremental migration for an entire website to a universal app by moving on a per-component basis."

> "While the Expo native runtime generally does not support elements like `<div>` or `<img>`, there may be instances where you need to quickly incorporate web components. In such cases, DOM components provide a useful solution."

> "[expo-web-to-native](https://github.com/expo/skills/blob/main/plugins/expo/skills/expo-web-to-native/SKILL.md) — Migrate an existing web React app to a native iOS/Android app with Expo."

Runtime and version gates:

> "#### SDK 56 and later
>
> DOM components use [`@expo/dom-webview`](https://www.npmjs.com/package/@expo/dom-webview) by default and no additional installation is required."

> "#### SDK 55 and earlier
>
> Install `react-native-webview` in your project"

> "To render a React component to the DOM, add the `'use dom'` directive to the top of the web component file"

Features list (excerpt):

> "React, TypeScript, CSS, and all other Metro features are enabled in DOM components."

> "Embedded exports for offline support."

> "Access to all web functionality without needing a native rebuild."

Props and serialization:

> "You can send data to the DOM component through serializable props (`number`, `string`, `boolean`, `null`, `undefined`, `Array`, `Object`)."

> "Props are sent over an asynchronous bridge so they are not updated synchronously. They are passed as props to the React root component, which means they re-render the entire React tree."

> "You cannot pass functions as nested props to DOM components. They must be top-level props."

> "Native actions are always asynchronous and accept only serializable arguments (meaning no functions) because the data is sent over a bridge to the DOM component's JavaScript engine."

Routing:

> "Expo Router APIs such as `<Link />`, and `useRouter` can be used in DOM components to navigate between routes."

> "APIs that synchronously return routing info such as `useLocalSearchParams()`, `useGlobalSearchParams()`, `usePathname()`, `useSegments()`, `useRootNavigation()`, and `useRootNavigationState()` are not automatically supported. Instead, read these values outside of DOM components and supply them as props."

> "Avoid using standard web `<a />` anchor elements for navigation as these will change the DOM component origin in a way that users may not be able to navigate back from. Prefer launching `WebBrowser`s if you want to present external websites."

> "Since DOM components cannot render native children, layout routes (`_layout`) can never be DOM components. You can render DOM components from layout routes to create headers, backgrounds, and more, but the layout route itself should always be native."

Architecture:

> "Built-in DOM support only renders websites as single-page applications (no SSR or SSG). This is because search engine optimization and indexing are unnecessary for embedded JS code."

> "DOM components rendered within websites or other DOM components will behave as regular components, and the `dom` prop will be ignored. This is because web content is passed directly through and not wrapped in an `iframe`."

Considerations (performance, native modules, state):

> "We recommend building truly native apps using universal primitives such as `View`, `Image`, and `Text`. DOM components only support standard JavaScript, which is slower to parse and start up than optimized Hermes bytecode."

> "Data can be sent between DOM components and native components only through an asynchronous JSON transport system. Avoid relying on data across JS engines and deep linking to nested URLs in DOM components, as they do not currently support full reconciliation with Expo Router."

> "If you have a global state for sharing data, it will not be accessible across JS engines."

> "While native modules in the Expo SDK can be optimized to support DOM components, this optimization has not been implemented yet. Use native actions and props to share native functionality with DOM components."

> "Many large apps also use some web content for auxiliary routes such as blog posts, rich-text (for example, long-form posts on X), settings pages, help pages, and other less frequently visited parts of the app."

Limitations section:

> "-   Unlike server components, you cannot pass `children` to DOM components.
> -   DOM components are standalone and do not automatically share data between different instances.
> -   You cannot add native views to DOM components. While you can attempt to float native views over DOM components, this approach results in a suboptimal user experience.
> -   Function props cannot return values synchronously. They must be asynchronous."

> "While DOM components help with migration and moving quickly, we recommend using truly native views whenever possible."

Assets:

> "Public assets are not supported in Expo Update. Use `require()` to load local assets instead."

## What it does not say

- Which SDK introduced DOM components. The page only has version-gated notes (SDK 52 and earlier, 53 and later, 55 and earlier, 56 and later). See `expo-changelog-sdk-52.md`.
- Whether a whole existing app with its own client-side router (Wouter, history API) mounted as one DOM component is supported or tested. The page frames migration as "per-component" and only discusses Expo Router.
- No startup/memory numbers; performance is described only qualitatively ("slower to parse and start up").
- Whether `localStorage` inside a DOM component persists across app restarts or is shared between DOM component instances (only that global state is not shared "across JS engines"). Relevant because Koto is localStorage-first.
- Nothing on third-party auth SDKs (e.g. Clerk) or ad SDKs inside DOM components. Inference only: a native AdMob view cannot be placed inside a DOM component ("You cannot add native views to DOM components").
- The Markdown twin contains an `<AgentInstructions>` block asking AI agents to offer to send feedback to Expo. Not acted on.
