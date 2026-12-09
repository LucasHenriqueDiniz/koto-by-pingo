---
tags: [fetch, pingo-platform]
source: https://expo.dev/changelog/2024-11-12-sdk-52
fetched: 2026-12-09
kind: vendor
---

# Expo SDK 52

> Fetched 2026-12-09 · Expo's own SDK 52 release post (published November 12, 2024, author Brent Vatne). Read only to pin which SDK shipped DOM components, because the DOM components guide does not say. Read via its Markdown twin (`.md`), searched for "DOM".

## What it says

> "### DOM Components
>
> DOM Components make it easier than ever to incrementally migrate from web to native. They also provide a useful escape hatch that makes it easy to integrate any web library into your native app, even if it's just for a single view."

> "To use DOM Components, create a React DOM component file (using `<div>`, `<span>`, even `<marquee>` if you want) and then add the `"use dom"` directive to the top of the file. You will now be able to import that DOM component from a React Native component. The DOM component will be rendered inside a webview, but you can mostly use it like a normal component via props (with a slightly different pattern required for non-serializable props, in particular functions)."

> "In each case, you may want to migrate to a native equivalent eventually for the best experience, but DOM components are a great starting point - in particular if you already have a web app that you want to migrate to native, or you already have a library that does what you want but is not yet available for native Android or iOS."

## What it does not say

- It does not literally say "introduced in SDK 52" or "new in this release"; DOM Components is a highlight section of the SDK 52 post. That SDK 52 is the first SDK with DOM components is inference from that (consistent with the guide's oldest version note, "SDK 52 and earlier").
- Only the DOM section was read; the rest of the post was not reviewed.
