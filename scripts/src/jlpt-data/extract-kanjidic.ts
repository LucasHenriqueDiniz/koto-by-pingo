/**
 * Cuts the KANJIDIC2 JSON (17 MB) down to the kanji on the JLPT lists in scripts/sources,
 * keeping only what the generator reads: stroke count, readings and English meanings.
 *
 * Usage: node scripts/src/jlpt-data/extract-kanjidic.ts <path to kanjidic2-all-*.json>
 * The input is the "kanjidic2-all" file from https://github.com/scriptin/jmdict-simplified/releases.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { JLPT_LEVELS, SOURCES, readKanjiList } from './sources.ts';

interface KanjidicReading {
  type: string;
  value: string;
}

interface KanjidicCharacter {
  literal: string;
  misc: { strokeCounts: number[] };
  readingMeaning: {
    groups: Array<{ readings: KanjidicReading[]; meanings: Array<{ lang: string; value: string }> }>;
  } | null;
}

interface KanjidicFile {
  version: string;
  dictDate: string;
  characters: KanjidicCharacter[];
}

export interface KanjiSource {
  literal: string;
  strokes: number;
  onyomi: string[];
  kunyomi: string[];
  meaningsEn: string[];
}

export interface KanjiExtract {
  source: string;
  version: string;
  dictDate: string;
  characters: KanjiSource[];
}

const input = process.argv[2];
if (!input) {
  console.error('Usage: node scripts/src/jlpt-data/extract-kanjidic.ts <kanjidic2-all-*.json>');
  process.exit(1);
}

const file = JSON.parse(readFileSync(input, 'utf8')) as KanjidicFile;
const byLiteral = new Map(file.characters.map((character) => [character.literal, character]));

const wanted = JLPT_LEVELS.flatMap((level) => readKanjiList(level));
const characters: KanjiSource[] = wanted.map((literal) => {
  const entry = byLiteral.get(literal);
  if (!entry) throw new Error(`${literal} is not in KANJIDIC2`);
  const groups = entry.readingMeaning?.groups ?? [];
  const readings = groups.flatMap((group) => group.readings);
  return {
    literal,
    strokes: entry.misc.strokeCounts[0],
    onyomi: readings.filter((reading) => reading.type === 'ja_on').map((reading) => reading.value),
    kunyomi: readings.filter((reading) => reading.type === 'ja_kun').map((reading) => reading.value),
    meaningsEn: groups.flatMap((group) => group.meanings.filter((meaning) => meaning.lang === 'en').map((meaning) => meaning.value)),
  };
});

const extract: KanjiExtract = {
  source: 'KANJIDIC2 (EDRDG), JSON by jmdict-simplified',
  version: file.version,
  dictDate: file.dictDate,
  characters,
};

const outPath = join(SOURCES, 'kanjidic2', 'jlpt-kanji.json');
const { characters: rows, ...header } = extract;
const headerJson = JSON.stringify(header).slice(0, -1);
writeFileSync(outPath, `${headerJson},"characters":[\n${rows.map((row) => JSON.stringify(row)).join(',\n')}\n]}\n`);
console.log(`Wrote ${characters.length} kanji to ${outPath}`);
