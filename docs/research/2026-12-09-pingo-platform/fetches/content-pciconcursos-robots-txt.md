---
tags: [fetch, pingo-platform]
source: https://www.pciconcursos.com.br/robots.txt
fetched: 2026-12-09
kind: vendor
---

# robots.txt — PCI Concursos

> Fetched 2026-12-09 · Crawler policy of PCI Concursos, read to see whether automated access to the provas files is disallowed.

## What it says

> "User-agent: *
> Allow: /
> Disallow: /acesso/
> Disallow: /discussao/
> [...]
> Disallow: /pdf/
> Disallow: /ebook/
> [...]
> Disallow: /*.pdf
> Disallow: /*.php"

## What it does not say

- It does not disallow the question/prova HTML pages in general (`Allow: /`); it does disallow PDF paths, which is where downloadable provas typically sit (inference: if the scraper pulled PDFs from PCI, it ignored robots.txt).
- robots.txt is a crawler convention, not a contract or licence.
