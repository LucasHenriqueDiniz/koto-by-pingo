import { vocabulary } from '../data/vocabulary';
import { getMasteredWords, getNeverSeenWords, getWeakWords } from '../services/progress/progress.local';
import { meaningIn, type Locale } from '../strings/locale';
import type { VocabularyWord } from '../types/vocabulary';
import { pickDistinct } from './rounds';
import { shuffle } from './scoring';

export type WordScope = 'todos' | 'neverSeen' | 'weak' | 'mastered';

function idsInScope(scope: Exclude<WordScope, 'todos'>): string[] {
  if (scope === 'weak') return getWeakWords(vocabulary.length);
  return scope === 'neverSeen' ? getNeverSeenWords() : getMasteredWords();
}

/** The words of a scope and a category, exactly those: none when nothing matches, never others in their place. */
export function wordsInScope(scope: WordScope, category: string): VocabularyWord[] {
  const words = category === 'todos' ? vocabulary : vocabulary.filter(w => w.category === category);
  if (scope === 'todos') return words;
  const ids = new Set(idsInScope(scope));
  return words.filter(w => ids.has(w.id));
}

/**
 * A quiz's options: the answer and three others, all with different texts. The others come from the
 * whole vocabulary, because the words being practised may be one or two.
 */
function optionsFor(answer: VocabularyWord, textOf: (word: VocabularyWord) => string): VocabularyWord[] {
  const others = vocabulary.filter(w => textOf(w) !== textOf(answer));
  return shuffle([answer, ...pickDistinct(others, 3, textOf)]);
}

export function meaningOptions(answer: VocabularyWord, locale: Locale): VocabularyWord[] {
  return optionsFor(answer, w => meaningIn(w, locale));
}

export function readingOptions(answer: VocabularyWord): string[] {
  return optionsFor(answer, w => w.romaji).map(w => w.romaji);
}
