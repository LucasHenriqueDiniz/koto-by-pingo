---
tags: [fetch, pingo-platform]
source: https://github.com/yunger7/enem-api · https://api.enem.dev/v1/exams/2023/questions/1
fetched: 2026-12-09
kind: secondary
---

# yunger7/enem-api — public ENEM question dataset

> Fetched 2026-12-09 · the scraper's `scripts/import-enem.mjs` reads this dataset's layout (`<year>/details.json`, `questions/<n>/details.json` with `context`, `files`, `alternativesIntroduction`); read to learn its licence and why 666 ENEM questions have broken images.

## What it says

GitHub API, measured:

```
{"description":"API pública e open-source para listagem de provas e questões do Exame Nacional do Ensino Médio (ENEM).","full_name":"yunger7/enem-api","homepage":"https://enem.dev","license":"GPL-2.0","pushed_at":"2025-12-14T14:54:03Z","stargazers_count":372}
```

The live API's question 1 of 2023 carries the upstream placeholder for a missing image:

> "![](https://enem.dev/broken-image.svg)"

## What it does not say

- The GPL-2.0 licence covers the project's code; whether it says anything about the questions themselves (INEP's content) was not read.
- Whether the upstream ever recovers the missing images. Recovering them means extracting from INEP's PDFs.
