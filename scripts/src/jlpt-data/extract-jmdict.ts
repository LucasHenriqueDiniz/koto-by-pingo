/**
 * Cuts JMdict (120 MB as JSON) down to one fact per word on the JLPT lists in scripts/sources: whether
 * JMdict marks it "uk", "word usually written using kana alone". The generator shows those words in
 * kana (spelling.ts, rule 3).
 *
 * Usage: node scripts/src/jlpt-data/extract-jmdict.ts <path to jmdict-eng-*.json>
 * The input is the "jmdict-eng" file (not the "common" one) from
 * https://github.com/scriptin/jmdict-simplified/releases.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { JLPT_LEVELS, SOURCES, readWordRows } from './sources.ts';
import type { WordRow } from './sources.ts';

interface JmdictSense {
  appliesToKanji: string[];
  appliesToKana: string[];
  misc: string[];
}

interface JmdictWord {
  id: string;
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
 * sense (事 is こと in kana as a grammar word, but not as "matter") does not count.
 */
function isUsuallyKana(row: WordRow, entry: JmdictWord): boolean {
  const main = entry.sense.find((sense) => applies(sense.appliesToKana, row.kana) && applies(sense.appliesToKanji, row.kanji));
  return main?.misc.includes('uk') ?? false;
}

const rows = JLPT_LEVELS.flatMap((level) => readWordRows(level)).filter((row) => row.kanji);
const notInJmdict: string[] = [];
const usuallyKana: UsuallyKanaExtract['usuallyKana'] = [];
for (const row of rows) {
  const entry = byId.get(row.id.split('-')[0]);
  if (!entry) notInJmdict.push(row.id);
  else if (isUsuallyKana(row, entry)) usuallyKana.push({ id: row.id, kana: row.kana, kanji: row.kanji });
}

const extract: UsuallyKanaExtract = {
  source: 'JMdict (EDRDG), JSON by jmdict-simplified',
  version: file.version,
  dictDate: file.dictDate,
  rowsChecked: rows.length,
  notInJmdict,
  usuallyKana,
};

const outPath = join(SOURCES, 'jmdict', 'jlpt-usually-kana.json');
const { usuallyKana: entries, ...header } = extract;
const headerJson = JSON.stringify(header).slice(0, -1);
writeFileSync(outPath, `${headerJson},"usuallyKana":[\n${entries.map((entry) => JSON.stringify(entry)).join(',\n')}\n]}\n`);
console.log(`Checked ${rows.length} rows: ${usuallyKana.length} usually in kana, ${notInJmdict.length} not in JMdict. Wrote ${outPath}`);
