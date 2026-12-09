---
status: todo
kanban: b1ea7063-ac5d-4821-a593-ea22a9bf2835
---

# Slice 5 — "Remover anúncios": one Play one-time product

**Delivers**
- `remove_ads` as a one-time product in Play Console, priced about R$ 9,90;
- a buy button on the settings page;
- `capacitor-plugin-cdv-purchase` 13.20, which acknowledges the purchase and queries owned purchases on every start;
- an ads adapter that renders nothing while `remove_ads` is owned (decision D6).

**Needs**
- Slices 3 and 4.
- The app uploaded to at least an internal-testing track, because Play only sells products of an uploaded app.
- A license-tester Google account added in Play Console by the owner.

**Tests** on a real phone with the license tester:
- buy → banners vanish without a restart;
- clear app data and reopen → banners stay gone after the start-up query;
- refund in Play Console → banners return on the next start;
- after 3 days the purchase is still owned, which proves it was acknowledged ("purchases are refunded after 3 days" otherwise).

**Done when** all four checks pass on the internal-testing build, and the web build still has no purchase code (`grep -rn cdv-purchase artifacts/koto/src/adapters/web | wc -l` is 0).
