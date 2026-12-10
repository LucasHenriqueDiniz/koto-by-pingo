---
tags: [fetch, pingo-platform]
source: https://support.google.com/googleplay/android-developer/answer/14151465?hl=en
fetched: 2026-12-09
kind: primary
---

# App testing requirements for new personal developer accounts (Play Console Help)

> Fetched 2026-12-09 · the account (personal, used for the QI app) must clear this gate; the question is whether every new app clears it again.

## What it says

> "Google Play requires personal developer accounts created after November 13, 2023, to test their apps before those apps are eligible for distribution on Google Play."

> "Developers with personal accounts created after November 13, 2023, must run a closed test for their app with a minimum of 12 testers who have been opted in continuously for at least 14 days. When you meet these criteria, you can apply for production access on the Dashboard in Play Console to distribute your app on Google Play."

> "At least 12 testers must be opted in to your closed test when you apply for production access, and they must have been opted in continuously for the preceding 14 days."

> "Review usually takes seven days or less, but can occasionally take longer."

> "Testers who opt in, test for fewer than 14 days, and then opt out do not count toward the requirement."

## What it does not say

- It never says outright "once per account" or "once per app". Every sentence is framed per app ("test their apps before those apps are eligible", "a closed test for their app", "apply for production access on the Dashboard"), and the Dashboard is per app. Reading it as **per app** is the conservative inference. The Console for a second app will show it either way.
- Nothing forbids reusing the same testers (the same Google Group or email list) across apps.
