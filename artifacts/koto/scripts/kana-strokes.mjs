/**
 * Writes src/data/kanaStrokes.json and kanjiStrokes.json: the strokes of every kana, and of every kanji of
 * src/data/kanji.ts, in writing order, from KanjiVG
 * (© Ulrich Apel, CC BY-SA 3.0, https://kanjivg.tagaini.net; credited on /creditos). They ship with the
 * app because a kana is written by hand on its pages, with no network in the Android app. The kanji are only in the
 * Android app: the site gets them from the CDN one by one (src/data/strokeData.ts). Run it by hand, and again when a
 * kanji is added: node scripts/kana-strokes.mjs
 */
import { writeFile } from 'node:fs/promises';
import { allKana } from '../src/data/kana.ts';
import { kanji } from '../src/data/kanji.ts';

const BASE = 'https://cdn.jsdelivr.net/gh/KanjiVG/kanjivg@master/kanji/';
/** Every character of the kana data (きゃ is き and a small ゃ), and the three that only words have. */
const characters = [...new Set([...allKana.flatMap(kana => [...kana.character]), 'っ', 'ッ', 'ー'])];

async function strokesOf(character) {
  const response = await fetch(`${BASE}${character.codePointAt(0).toString(16).padStart(5, '0')}.svg`);
  if (!response.ok) throw new Error(`${character}: ${response.status}`);
  const svg = await response.text();
  const group = svg.slice(svg.indexOf('id="kvg:StrokePaths'), svg.indexOf('id="kvg:StrokeNumbers'));
  return [...group.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map(match => match[1]);
}

async function write(file, list) {
  const lines = [];
  for (const character of list) lines.push(`  ${JSON.stringify(character)}: ${JSON.stringify(await strokesOf(character))}`);
  await writeFile(new URL(`../src/data/${file}`, import.meta.url), `{\n${lines.join(',\n')}\n}\n`);
  console.log(`${file}: ${lines.length} characters`);
}

await Promise.all([write('kanaStrokes.json', characters), write('kanjiStrokes.json', new Set(kanji.map(item => item.character)))]);
