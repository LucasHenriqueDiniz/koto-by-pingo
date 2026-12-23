import type { KanjiExampleWord, KanjiItem } from '../types/kanji';
import { vocabulary } from './vocabulary';

const wordById = new Map(vocabulary.map(word => [word.id, word]));

/** A word that has the kanji: one the vocabulary teaches when there is one, else the kanji's own. */
export function exampleOf(item: KanjiItem): KanjiExampleWord | undefined {
  const word = item.exampleWordIds?.length ? wordById.get(item.exampleWordIds[0]) : undefined;
  if (word) return { japanese: word.japanese, reading: word.kana, meaningPt: word.meaningPt, meaningEn: word.meaningEn };
  return item.examples?.[0];
}
