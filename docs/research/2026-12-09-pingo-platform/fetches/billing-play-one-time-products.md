---
tags: [fetch, pingo-platform]
source: https://support.google.com/googleplay/android-developer/answer/16430488?hl=en
fetched: 2026-12-09
kind: primary
---

# Overview of one-time products (Play Console Help)

> Fetched 2026-12-09 · Play Console's definition of one-time products; read to confirm a "remove ads" unlock is configured as a one-time product.

## What it says

> "Play is introducing changes in the way that one-time products (earlier referred to as in-app products) are defined and managed in Play. One-time products can include items like virtual goods (such as game levels, gems, coins or potions) and premium services within your app on Google Play. As before, when using Google Play's billing system, you can continue to offer one-time products that charge users on a one-time basis."

> "- One-time product: A product object defines what the user is buying.
> - Purchase option: A purchase option defines how the entitlement is granted to the user, its price, and where (region) the product will be available. A single product can have multiple purchase options, which can represent different prices in different regions.
> - Offer: Offers can affect the price of the purchase option they are linked to, and can be used to model discounts or a pre-order. A single purchase option can have multiple offers."

> "Buy | User acquires the entitlement of the product."
> "Rent | User can access the product for a fixed period of time."

> "Go to the One-time products page (Monetize with Play > Products > One-time products)"

> "Some features described below are currently available only in an Early Access Program (EAP)."

## What it does not say

- It never uses the words "consumable" or "non-consumable". Play Console has no such toggle on this page; the distinction is made in app code (consume vs acknowledge), see billing-android-integrate-purchases.md.
