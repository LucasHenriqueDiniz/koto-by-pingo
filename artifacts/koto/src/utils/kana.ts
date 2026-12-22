import type { KanaItem } from '../types/kana';
import { allKana } from '../data/kana';
import { pickDistinct } from './rounds';
import { shuffle } from './scoring';

export function normalizeRomaji(input: string): string {
  return input.trim().toLowerCase();
}

export function checkAnswer(input: string, correctRomaji: string): boolean {
  const normalized = normalizeRomaji(input);
  const correct = normalizeRomaji(correctRomaji);
  // Accept alternate spellings
  const alternatives: Record<string, string[]> = {
    'shi': ['si'],
    'chi': ['ti'],
    'tsu': ['tu'],
    'fu': ['hu'],
    'wo': ['o'],
    'n': ['nn', 'n\''],
  };
  if (normalized === correct) return true;
  const alts = alternatives[correct] || [];
  return alts.includes(normalized);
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
