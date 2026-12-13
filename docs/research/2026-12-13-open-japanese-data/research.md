---
tags: [research, koto, content, licensing]
status: active
decided: 2026-12-13
---

# Which open data can Koto ship for N5 to N1, and under what terms?

> Verdict: build the JLPT word and kanji lists from **Jonathan Waller's lists** (CC BY), as cleaned and linked to JMdict by
> **yomitan-jlpt-vocab** (CC BY-SA 4.0), and take kanji readings and stroke counts from **KANJIDIC2** (CC BY-SA 4.0). The
> result is a derived database under **CC BY-SA 4.0**, kept in its own files with its own licence and credited on a screen of
> its own (`/creditos`). pt-BR meanings are written for Koto: no open source has usable Portuguese glosses for words, and
> KANJIDIC2's Portuguese kanji meanings are too uneven to show as they are. Grammar explanations are written from scratch.
> The Cure Dolly transcript has no licence and is used only as a reference for order and as an external link.

Unblocks [[learning-path]] (`docs/pitches/learning-path.md`). Every source below was read on 2026-12-13; the copies used to
generate data were saved outside the repo, under `D:\PC-Setup\turno-da-noite-2026-12-13\fontes\`, and nothing from them was run.

## What was blocking

Koto has 45 words, 145 kanji (labelled N5 and N4) and two 16-question mock exams. Someone who wants to go from zero to N1 needs
roughly 8,000 words and 2,200 kanji, which nobody types by hand in a night or a month. The question was which lists can be
shipped inside a proprietary app, what each licence then asks of the app, and where the pt-BR text comes from.

## Findings

### 1. Word lists per level: Waller, through yomitan-jlpt-vocab

There is no official JLPT word list since 2010. The lists everyone uses (Jisho included) are Jonathan Waller's, published at
`tanos.co.uk/jlpt/` under Creative Commons BY. That site no longer resolves (DNS failure on 2026-12-13), so the lists come
from a mirror.

| source | what it has | licence | used |
|---|---|---|---|
| `stephenmk/yomitan-jlpt-vocab`, `original_data/n{1..5}.csv`, commit `b062d4e` | `jmdict_seq, kana, kanji, waller_definition` per word | repo CC BY-SA 4.0; Waller's data CC BY | **yes**: the word list, the English gloss, and the JMdict id |
| same repo, `yomitan-jlpt-vocab/term_meta_bank_{1..5}.json` | the spelling the author corrected against JMdict (歯磨 → 歯磨き, 明い → 明るい) | CC BY-SA 4.0 | **yes**: overrides the written form |
| `Bluskyo/JLPT_Vocabulary` | Waller's lists parsed from the PDFs, no JMdict link | repo MIT; data CC BY (Waller) | for the kanji lists only (section 2) |
| `jamsinclair/open-anki-jlpt-decks` | CSV notes per level | MIT on the repo; the data's licence is not stated | no |
| `elzup/jlpt-word-list` | CSV per level | not checked | no |

Sizes, in words: N5 684, N4 640, N3 1,730, N2 1,812, N1 3,427 (8,293 in all). The files are 24 KB (N5), 25 KB (N4), 89 KB (N3),
95 KB (N2) and 199 KB (N1).

The author of yomitan-jlpt-vocab says himself that the lists are "essentially an educated guess" and were not curated in the
last decade. They are still the standard, and Koto says on the credits screen that no official list exists.

### 2. Kanji per level: Waller, through Bluskyo

`Bluskyo/JLPT_Vocabulary`, `data/kanji/parsedData/n{1..5}_kanji.csv`, commit `4358f93`: N5 79, N4 166, N3 367, N2 367, N1 1,232
(2,211 in all). Data CC BY (Waller), repo MIT.

Koto's own `kanji.ts` labels 100 kanji N5 and 45 N4. It follows another split: some of its "N5" kanji (兄, 妹, 明, 昨, 週, 曜) are
N4 in Waller. The generated lists follow Waller; `kanji.ts` is left alone until its own slice (plan slice 13).

### 3. Kanji readings, stroke counts and meanings: KANJIDIC2

KANJIDIC2 is the EDRDG's kanji dictionary. The JSON conversion `scriptin/jmdict-simplified` 3.6.2 (KANJIDIC2 dated 2026-12-07,
`kanjidic2-all-3.6.2+20261208010459.json.zip`, 1,552,881 bytes, 17.7 MB unzipped) carries every language the XML has.

- **Licence:** CC BY-SA 4.0. The EDRDG licence page adds conditions for apps: the acknowledgement goes on a screen of its own
  ("About" or "Sources"; a mention only on a start-up screen is "not sufficient"), with links to the licence and the project
  pages, and the data should be kept reasonably current. Commercial use is allowed.
- **Coverage in Portuguese:** all 79 N5 and all 166 N4 kanji have `pt` meanings.
- **Quality of the Portuguese:** uneven, and not shippable as is. From the first 25 N4 kanji: 社 "firme" (a mistranslation of
  *firm*, the company), 動 "jáfusão" (a typo for *confusão*), 通 "comutar" (*commute*), 立 "Ficar de pé" (stray capital).
  Koto writes its own pt-BR meanings for the kanji it shows, and uses KANJIDIC2 for readings, stroke counts and the English.

### 4. Stroke order: KanjiVG

KanjiVG (Ulrich Apel) is CC BY-SA 3.0, one SVG per character, kana included. Koto **already** loads it at run time from jsDelivr
(`src/data/strokeData.ts`) for the stroke animation on `/kana/aprender` and in the tracing mode, and **nothing in the app credits
it today**. The privacy page mentions the CDN; that is not attribution. The credits screen fixes this.

### 5. Example sentences: Tatoeba (not used yet)

Tatoeba's sentences are CC BY 2.0 FR (some also CC0); audio has a per-contributor licence, and an empty licence field means the
audio may not leave Tatoeba. The downloads are weekly `.tar.bz2` exports, with Japanese–Portuguese pairs available through the
per-language filters and the links file. Not used tonight: picking one good sentence per word needs its own review (plan slice 12).

### 6. Audio

No open audio set was adopted. The app already speaks through the device's speech engine (the `speech` port), which needs no
licence and works offline on Android. Tatoeba audio is the candidate for real recordings, contributor by contributor.

### 7. Portuguese

| need | open source in pt-BR | decision |
|---|---|---|
| word meanings | none found. JMdict's other languages are Dutch, French, German, Hungarian, Russian, Slovenian, Spanish and Swedish | written for Koto, one short gloss per word, checked against the English gloss |
| kanji meanings | KANJIDIC2 `pt`, uneven (section 3) | written for Koto |
| grammar | none with a licence | written for Koto, short, with examples |
| example sentences | Tatoeba has jpn–por pairs | later (slice 12) |

### 8. The Cure Dolly transcript: reference only

`Kellenok/cure-script` (site `kellenok.github.io/cure-script/`) transcribes Cure Dolly's lessons. The GitHub API returns
`"license": null`: all rights reserved by default. Nothing from it is copied. It is used for two things:

- **order and approach**, as one input among others: the core sentence first (noun, adjective and verb sentences), then the
  "invisible" subject and を, then は, then tense, verb groups and the て-form. Koto's level 1 follows a similar order;
- **an external link** on the lessons, for whoever wants to go deeper.

## What a CC BY-SA database inside a proprietary app means

- ShareAlike binds **adaptations of the licensed material**. The generated word and kanji files are adaptations, so they are
  CC BY-SA 4.0, and so are the pt-BR glosses stored with them, which is simplest and costs nothing.
- The app's code and its original lessons are a separate work that **uses** the database. They stay under the repo's licence.
  This is the usual reading for a database consulted by software; the files are kept apart so the line is visible:
  `artifacts/koto/src/data/open/` holds the generated data and its `LICENSE.md`, and nothing else is in that folder.
- Attribution goes on `/creditos`, a screen of its own, linked from the footer and from every page that shows the data.
- The EDRDG asks for reasonably current data. The generator re-runs from new source files with one command; refreshing is a
  maintenance task, written in the plan.

This is not legal advice. The reading above is the one the EDRDG's own licence page describes for apps.

## Verdict

1. Words: Waller via yomitan-jlpt-vocab, with the JMdict id kept, the corrected spelling, and Waller's English gloss.
2. Kanji: Waller's level lists via Bluskyo, readings and stroke counts from KANJIDIC2, meanings written for Koto.
3. pt-BR: written for Koto, for words, kanji meanings and every explanation.
4. Licence: the generated files are CC BY-SA 4.0, in their own folder with their own `LICENSE.md`, credited on `/creditos`.
5. KanjiVG gets the credit it is owed today.
6. Load per level: the generated files are split by level and imported on demand, so a learner on N5 never downloads N1.

## Sources

- EDRDG licence: https://www.edrdg.org/edrdg/licence.html (`fetches/edrdg-licence.md`)
- yomitan-jlpt-vocab: https://github.com/stephenmk/yomitan-jlpt-vocab (`fetches/yomitan-jlpt-vocab.md`)
- JLPT_Vocabulary (Bluskyo): https://github.com/Bluskyo/JLPT_Vocabulary (`fetches/bluskyo-jlpt-vocabulary.md`)
- jmdict-simplified releases: https://github.com/scriptin/jmdict-simplified/releases
- KanjiVG: https://kanjivg.tagaini.net/ (`fetches/kanjivg.md`)
- Tatoeba downloads: https://tatoeba.org/en/downloads (`fetches/tatoeba-downloads.md`)
- Cure Dolly transcript: https://github.com/Kellenok/cure-script (`fetches/cure-script.md`)
