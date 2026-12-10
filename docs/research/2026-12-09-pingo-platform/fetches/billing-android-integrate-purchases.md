---
tags: [fetch, pingo-platform]
source: https://developer.android.com/google/play/billing/integrate?hl=en
fetched: 2026-12-09
kind: primary
---

# Integrate the Google Play Billing Library into your app (Android Developers)

> Fetched 2026-12-09 · Google's integration guide; read because Play Console pages do not use the word "non-consumable", and a "remove ads" unlock is one.

## What it says

> "Acknowledge delivery of the content. For consumable products, consume the purchase so that the user can buy the item again."

> "ProductType can be either ProductType.INAPP for one-time products or" [subscriptions]

> "Non-consumable products
> To acknowledge non-consumable purchases, if your app has a secure backend, we recommend using Purchases.products:acknowledge to reliably acknowledge purchases. Make sure the purchase hasn't been previously acknowledged by checking the acknowledgementState from the result of calling Purchases.products:get.
> If your app is client-only, use BillingClient.acknowledgePurchase() from the Google Play Billing Library in your app."

> "This is done by acknowledging the purchase and must be done within three days so that the purchase isn't automatically refunded and entitlement revoked."

> "This is critical since purchases are refunded after 3 days if your app has not processed the purchase."

## What it does not say

- No Console setting called "non-consumable": the same one-time product (ProductType.INAPP) is non-consumable when the app acknowledges and never consumes it (inference from the two sections above).
