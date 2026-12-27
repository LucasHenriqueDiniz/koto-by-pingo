import type { KanaItem } from '../types/kana';
import { allKana } from '../data/kana';
import { pickDistinct } from './rounds';
import { shuffle } from './scoring';

/**
 * The other spellings the typing mode takes, besides the Hepburn romaji it shows: Kunrei-shiki and
 * Nihon-shiki where they differ from it, and the ways to type ん. By the kana's id without its script,
 * because じ and ぢ share a romaji but not a spelling: `di` is only ぢ.
 */
const OTHER_SPELLINGS: Record<string, string[]> = {
  shi: ['si'],
  chi: ['ti'],
  tsu: ['tu'],
  fu: ['hu'],
  wo: ['o'],
  n: ['nn', "n'"],
  ji: ['zi'],
  di: ['zi', 'di'],
  du: ['du'],
  sha: ['sya'],
  shu: ['syu'],
  sho: ['syo'],
  cha: ['tya'],
  chu: ['tyu'],
  cho: ['tyo'],
  ja: ['zya'],
  ju: ['zyu'],
  jo: ['zyo'],
};

/** Every spelling that is right for a kana, the one it shows first. */
export function spellingsOf(kana: KanaItem): string[] {
  return [kana.romaji, ...(OTHER_SPELLINGS[kana.id.replace(/^[hk]-/, '')] ?? [])];
}

export function checkAnswer(input: string, kana: KanaItem): boolean {
  return spellingsOf(kana).includes(input.trim().toLowerCase());
}

/** What a kana sounds like: its romaji, except that を is said just like お. */
export function kanaSound(kana: KanaItem): string {
  return kana.romaji === 'wo' ? 'o' : kana.romaji;
}

/** The kana and three others of its script, in random order, for a question answered by ear: no two of them sound the same. */
export function listeningOptions(current: KanaItem): KanaItem[] {
  const others = allKana.filter(k => k.script === current.script && kanaSound(k) !== kanaSound(current));
  return shuffle([current, ...pickDistinct(others, 3, kanaSound)]);
}

/** The romaji of the kana and of three others of its script, in random order, for the quick choice. No two are the same: じ and ぢ are both `ji`. */
export function romajiOptions(current: KanaItem): string[] {
  const others = allKana.filter(k => k.script === current.script && k.romaji !== current.romaji);
  return shuffle([current, ...pickDistinct(others, 3, k => k.romaji)]).map(k => k.romaji);
}
