/**
 * Cuts JMdict (120 MB as JSON) down to two facts about the words on the JLPT lists in scripts/sources:
 *   - whether JMdict marks the word "uk", "word usually written using kana alone"; the generator shows
 *     those words in kana (spelling.ts, rule 3);
 *   - the dictionary's spelling, when Waller's is one JMdict tags as rare, outdated or irregular (位地 for
 *     位置), or differs from it only in okurigana or 々 (答 for 答え, 先先月 for 先々月); the generator
 *     uses the dictionary's (spelling.ts, rule 5).
 *
 * Usage: node scripts/src/jlpt-data/extract-jmdict.ts <path to jmdict-eng-*.json>
 * The input is the "jmdict-eng" file (not the "common" one) from
 * https://github.com/scriptin/jmdict-simplified/releases.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { JLPT_LEVELS, SOURCES, kanjiOf, readWordRows } from './sources.ts';
import type { WordRow } from './sources.ts';

interface JmdictSense {
  appliesToKanji: string[];
  appliesToKana: string[];
  misc: string[];
}

interface JmdictWritten {
  text: string;
  tags: string[];
}

interface JmdictReading {
  text: string;
  appliesToKanji: string[];
}

interface JmdictWord {
  id: string;
  kanji: JmdictWritten[];
  kana: JmdictReading[];
  sense: JmdictSense[];
}

interface JmdictFile {
  version: string;
  dictDate: string;
  words: JmdictWord[];
}

export interface UsuallyKanaExtract {
  source: string;
  version: string;
  dictDate: string;
  /** How many rows with a kanji spelling were looked up, to tell when the lists changed and this is stale. */
  rowsChecked: number;
  /** Rows whose JMdict number is no longer in JMdict; they keep the generator's other rules. */
  notInJmdict: string[];
  usuallyKana: Array<{ id: string; kana: string; kanji: string }>;
  /** Rows whose spelling the dictionary writes otherwise, with the dictionary's spelling. */
  dictionarySpellings: Array<{ id: string; kana: string; kanji: string; written: string }>;
}

const input = process.argv[2];
if (!input) {
  console.error('Usage: node scripts/src/jlpt-data/extract-jmdict.ts <jmdict-eng-*.json>');
  process.exit(1);
}

const file = JSON.parse(readFileSync(input, 'utf8')) as JmdictFile;
const byId = new Map(file.words.map((word) => [word.id, word]));

const applies = (list: string[], value: string) => list.includes('*') || list.includes(value);

/**
 * The word's first sense that applies to the row's reading and spelling is its main meaning, the one
 * the list teaches; a "uk" there means the word is usually written in kana. A "uk" only on a later
 * sense does not count. JMdict puts "uk" on the first sense of many everyday words (事, 出来る, 沢山),
 * and those are shown in kana; spelling.ts keeps the kanji where that reads worse.
 */
function isUsuallyKana(row: WordRow, entry: JmdictWord): boolean {
  const main = entry.sense.find((sense) => applies(sense.appliesToKana, row.kana) && applies(sense.appliesToKanji, row.kanji));
  return main?.misc.includes('uk') ?? false;
}

/** Tags on a spelling that JMdict lists but does not recommend: rare, search-only, outdated, irregular. */
const ODD_SPELLING = new Set(['rK', 'sK', 'oK', 'iK', 'io']);

/**
 * The spelling the dictionary uses instead of Waller's, if it uses another: the first spelling of the
 * entry that the row's reading has and JMdict does not tag as odd, either because Waller's is tagged
 * odd or because the two differ only in okurigana or 々. Other differences are left alone: 遭う and 会う
 * are one entry, but each spelling has its own meaning.
 */
function dictionarySpelling(row: WordRow, entry: JmdictWord): string | undefined {
  const reading = entry.kana.find((kana) => kana.text === row.kana);
  if (!reading) return undefined;
  const spellings = entry.kanji.filter((kanji) => applies(reading.appliesToKanji, kanji.text));
  const waller = spellings.find((kanji) => kanji.text === row.kanji);
  const good = spellings.filter((kanji) => !kanji.tags.some((tag) => ODD_SPELLING.has(tag)));
  const wallerIsOdd = !waller || waller.tags.some((tag) => ODD_SPELLING.has(tag));
  const choice = wallerIsOdd ? good[0] : good.find((kanji) => kanjiOf(kanji.text) === kanjiOf(row.kanji));
  return choice && choice.text !== row.kanji && (waller || kanjiOf(choice.text) === kanjiOf(row.kanji)) ? choice.text : undefined;
}

const rows = JLPT_LEVELS.flatMap((level) => readWordRows(level)).filter((row) => row.kanji);
const notInJmdict: string[] = [];
const usuallyKana: UsuallyKanaExtract['usuallyKana'] = [];
const dictionarySpellings: UsuallyKanaExtract['dictionarySpellings'] = [];
for (const row of rows) {
  const entry = byId.get(row.id.split('-')[0]);
  if (!entry) {
    notInJmdict.push(row.id);
    continue;
  }
  if (isUsuallyKana(row, entry)) usuallyKana.push({ id: row.id, kana: row.kana, kanji: row.kanji });
  const written = dictionarySpelling(row, entry);
  if (written) dictionarySpellings.push({ id: row.id, kana: row.kana, kanji: row.kanji, written });
}

const extract: UsuallyKanaExtract = {
  source: 'JMdict (EDRDG), JSON by jmdict-simplified',
  version: file.version,
  dictDate: file.dictDate,
  rowsChecked: rows.length,
  notInJmdict,
  usuallyKana,
  dictionarySpellings,
};

const outPath = join(SOURCES, 'jmdict', 'jlpt-usually-kana.json');
const { usuallyKana: kanaRows, dictionarySpellings: spellingRows, ...header } = extract;
const lines = (entries: object[]) => entries.map((entry) => JSON.stringify(entry)).join(',\n');
const headerJson = JSON.stringify(header).slice(0, -1);
writeFileSync(outPath, `${headerJson},"usuallyKana":[\n${lines(kanaRows)}\n],"dictionarySpellings":[\n${lines(spellingRows)}\n]}\n`);
console.log(
  `Checked ${rows.length} rows: ${usuallyKana.length} usually in kana, ${dictionarySpellings.length} spelled otherwise in JMdict, ` +
    `${notInJmdict.length} not in JMdict. Wrote ${outPath}`,
);
