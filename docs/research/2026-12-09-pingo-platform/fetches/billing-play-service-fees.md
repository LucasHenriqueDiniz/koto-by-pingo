---
tags: [fetch, pingo-platform]
source: https://support.google.com/googleplay/android-developer/answer/112622?hl=en
fetched: 2026-12-09
kind: primary
---

# Service fees (Play Console Help)

> Fetched 2026-12-09 · Google's own fee table for Play Billing; read to settle what Google keeps from a "remove ads" purchase on the first US$1M.

## What it says

> "Apps and in-app products sold through Google Play’s billing system or an Alternative Billing System (as defined below) in accordance with the Payments policy are subject to a service fee."

> "For transactions with users in Australia, the European Economic Area, Japan, United Kingdom, or United States:"

> "The applicable service fee will be determined by whether the transacting user's install is "new" or "existing", with the regional rollout date (June 30, 2026 for the EEA, UK, and US; September 30, 2026 for Australia and Japan) serving as the effective date:"

Table for those regions (cells read from the page HTML; the "First $1M" row is one cell spanning all three columns, `colspan="3"`):

| Service fee type | Auto-renewing subscriptions (new & existing installs) | Other transactions (new installs) | Other transactions (existing installs) |
|---|---|---|---|
| First $1M (USD) of annual earnings | "10% + 5% billing fee *" (spans all three columns) | | |
| Standard | "10% + 5% billing fee *" | "20% + 5% billing fee *" | "25% + 5% billing fee * OR; 20% for external web links" |
| When participating in the Play Games Level Up or Apps Experience programs | "10% + 5% billing fee *" | "15% + 5% billing fee *" | "20% + 5% billing fee * OR; 15% for external web links" |

> "* Billing fee applies when a user completes a purchase of an in-app digital service or feature using Google Play Billing or for the initial purchase of a paid app or game"

> "For all remaining markets until the announced updated service fees are rolled out globally:"

| Service fee type | Service fee |
|---|---|
| Developers enrolled in the 15% service fee tier | "15% for the first $1M (USD) revenue earned by the developer each year 30% for earnings in excess of $1M (USD) revenue earned by the developer each year" |
| Subscriptions | "15% for automatically renewing subscription products purchased by subscribers, regardless of revenue earned by the developer each year" |
| Other transactions | "15% or lower for eligible developers who qualify under programs such as the Play Media Experience Program" |

> "Learn more about our service fee by visiting Understanding Google Play’s Service Fee."

## What it does not say

- It does not say, for the US/EEA/UK/AU/JP table, whether the "First $1M (USD) of annual earnings" row requires enrollment. The row's label links to the 15% tier enrollment article (answer/10632485), which suggests (inference) the same Account Group enrollment applies, but the page does not state it.
- It does not list Brazil by name. Brazil is not among the five named regions, so (inference) Brazilian users fall under "all remaining markets": 15% on the first $1M, only if enrolled.
- It does not say what a non-enrolled developer pays in "remaining markets" (inference from the table structure: the standard 30% is implied but not printed on this page).
