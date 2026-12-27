import { beforeEach, describe, expect, it, vi } from 'vitest';
import { categories, vocabulary } from '../data/vocabulary';
import { recordWordAttempt } from '../services/progress/progress.local';
import { FakeStorage } from '../test/fakeStorage';
import { meaningOptions, readingOptions, wordsInScope } from './words';

/** Answers a word enough times to be difficult: four, one of them right. */
function makeDifficult(...wordIds: string[]) {
  for (const wordId of wordIds) {
    for (const correct of [true, false, false, false]) recordWordAttempt({ wordId, correct, mode: 'flashcards' });
  }
}

const ids = (words: { id: string }[]) => words.map(w => w.id).sort();

beforeEach(() => {
  vi.stubGlobal('localStorage', new FakeStorage());
});

describe('the words of a drill', () => {
  it.each([[['v-001']], [['v-001', 'v-002']], [['v-001', 'v-002', 'v-041']]])('are only the difficult ones: %j', difficult => {
    makeDifficult(...difficult);
    expect(ids(wordsInScope('weak', 'todos'))).toEqual(difficult);
  });

  it('are none when the scope has none', () => {
    expect(wordsInScope('weak', 'todos')).toEqual([]);
    expect(wordsInScope('mastered', 'todos')).toEqual([]);
  });

  it('stay in the chosen category', () => {
    makeDifficult('v-001', 'v-041');
    expect(ids(wordsInScope('weak', 'adjetivos'))).toEqual(['v-041']);
    expect(wordsInScope('weak', 'comida')).toEqual([]);
    for (const category of categories) {
      for (const scope of ['todos', 'neverSeen'] as const) {
        const words = wordsInScope(scope, category);
        expect(words.length).toBeGreaterThan(0);
        expect(words.every(w => w.category === category)).toBe(true);
      }
    }
  });

  it('are the whole vocabulary without a filter', () => {
    expect(wordsInScope('todos', 'todos')).toEqual(vocabulary);
  });
});

describe('the options of a vocabulary quiz', () => {
  it('are four different texts with the answer among them, however few words are being practised', () => {
    const wrong: string[][] = [];
    for (const word of vocabulary) {
      for (let round = 0; round < 200; round++) {
        const readings = readingOptions(word);
        const meanings = meaningOptions(word, 'pt-BR').map(w => w.meaningPt);
        const english = meaningOptions(word, 'en').map(w => w.meaningEn);
        for (const [options, answer] of [[readings, word.romaji], [meanings, word.meaningPt], [english, word.meaningEn]] as const) {
          if (new Set(options).size !== 4 || !options.includes(answer)) wrong.push([...options]);
        }
      }
    }
    expect(wrong).toEqual([]);
  });
});
