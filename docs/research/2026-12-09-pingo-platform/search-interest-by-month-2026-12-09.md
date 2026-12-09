---
tags: [research, pingo-platform]
measured: 2026-12-09
---

# Search interest by calendar month, Brazil, last 5 years (measured)

Google Trends, geo BR, `today 5-y`, weekly points (262), averaged per calendar month.
Fetched with `~/dev/pessoal/pesquisa-ideias-apps/scripts/trends.py`; raw series in `pesquisa-ideias-apps/data/trends/r3-enem-season.json`.
Values are relative to the highest weekly point among the four terms (= 100), so they compare across terms.

```
simulado enem      jan: 1.6 fev: 2.4 mar: 2.7 abr: 3.5 mai: 4.0 jun: 4.1 jul: 2.8 ago: 4.1 set: 4.7 out: 7.2 nov: 9.4 dez: 1.0
questões enem      jan: 6.6 fev:12.2 mar:17.0 abr:18.0 mai:17.4 jun:17.6 jul:12.6 ago:18.0 set:20.2 out:21.5 nov:48.3 dez: 6.6
simulado detran    jan:37.8 fev:40.2 mar:39.2 abr:39.3 mai:39.9 jun:37.4 jul:42.8 ago:39.5 set:37.8 out:36.0 nov:30.7 dez:28.7
aprender japonês   jan: 0.3 fev: 0.3 mar: 0.1 abr: 0.3 mai: 0.2 jun: 0.2 jul: 0.3 ago: 0.1 set: 0.3 out: 0.1 nov: 0.0 dez: 0.2
```

Mean of the last 52 weeks vs the 52 before (script output): questões enem 15.87 vs 19.02 · simulado detran 25.44 vs 33.87 · aprender japonês 0.50 vs 0.13.

Reading: ENEM interest peaks in October–November (the exam) and collapses in December–January; "simulado detran" is flat all year and about twice "questões enem", but fell a quarter year on year; Japanese in Portuguese is two orders of magnitude smaller than either.
