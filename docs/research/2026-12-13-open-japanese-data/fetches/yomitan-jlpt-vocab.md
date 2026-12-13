---
url: https://github.com/stephenmk/yomitan-jlpt-vocab
read: 2026-12-13
commit: b062d4e38c4bdd0950ae1d4ec55f04b176182e03
---

# yomitan-jlpt-vocab — notes

- Repo licence: CC BY-SA 4.0 (`LICENSE.txt`); `index.json` attribution: "© CC BY-SA 4.0 Stephen Kraus 2021-2025".
- Source of the lists: Jonathan Waller's JLPT Resources page (`tanos.co.uk/jlpt/`), used under Creative Commons BY.
- The author added the JMdict entry id for every word and replaced rare spellings with common ones, checked against JMdict.
- Limitation stated by the author: the lists are over ten years old, uncurated since, and an educated guess.
- Files used by Koto:
  - `original_data/n5.csv` (24,010 bytes, 684 words) and `n4.csv` (24,772 bytes, 640 words): columns
    `jmdict_seq,kana,kanji,waller_definition`.
  - `yomitan-jlpt-vocab/term_meta_bank_{4,5}.json`: `[term, "freq", { reading, frequency: { displayValue: "N5" } }]`, the
    corrected spelling per reading.
- Not yet used: `n3.csv` (88,623 bytes), `n2.csv` (95,356), `n1.csv` (199,103).
