import { describe, expect, it } from 'vitest';
import type { ChoiceQuestion } from '../../types/path';
import { hiragana, katakana } from '../kana';
import { PATH_LEVELS } from './index';
import { blockPassed, buildPlacementBlocks, stepsBefore } from './placement';

const levels = PATH_LEVELS.filter(level => level.steps.length > 0);
const kana = new Map([...hiragana, ...katakana].map(item => [item.character, item]));
/** Every question of a lesson's quiz, by `<step>/<question>`. */
const quizzes = new Map(
  PATH_LEVELS.flatMap(level => level.steps).flatMap(step => (step.kind === 'lesson' ? step.quiz.map(question => [`${step.id}/${question.id}`, question] as const) : [])),
);

/** The same tests every run. */
function seeded(seed: number) {
  let state = seed * 7919;
  return () => (state = (state * 48271) % 2147483647) / 2147483647;
}

describe('the placement test', () => {
  it('asks in the order of the levels, with options all different and the answer the right one', () => {
    const wrong = new Set<string>();
    for (let seed = 1; seed <= 200; seed++) {
      const blocks = buildPlacementBlocks(seeded(seed));
      expect(blocks.map(block => block.level.id)).toEqual(levels.map(level => level.id));
      for (const { level, questions } of blocks) {
        if (questions.length === 0) wrong.add(`${level.id}: no question`);
        for (const { id, japanese, options, answer } of questions) {
          for (const locale of ['pt-BR', 'en'] as const) {
            if (new Set(options.map(option => option[locale].trim().toLowerCase())).size !== options.length) wrong.add(`${id}: two options alike in ${locale}`);
          }
          const right = options[answer];
          if (!right) {
            wrong.add(`${id}: the answer is not an option`);
          } else if (level.id === 'nivel-0') {
            const romaji = kana.get(japanese!)!.romaji;
            const reading = romaji === 'wo' ? 'o' : romaji;
            if (right['pt-BR'] !== reading || right.en !== reading) wrong.add(`${id}: ${japanese} answered ${right['pt-BR']}`);
          } else {
            const source = quizzes.get(id) as ChoiceQuestion;
            const expected = source.options[source.answer];
            if (right['pt-BR'] !== expected['pt-BR'] || right.en !== expected.en) wrong.add(`${id}: answered ${right['pt-BR']}, not ${expected['pt-BR']}`);
          }
        }
      }
    }
    expect([...wrong]).toEqual([]);
  });

  it('counts a block as known from three quarters up', () => {
    expect(blockPassed(6, 8)).toBe(true);
    expect(blockPassed(5, 8)).toBe(false);
    expect(blockPassed(5, 6)).toBe(true);
    expect(blockPassed(4, 6)).toBe(false);
    expect(blockPassed(0, 0)).toBe(false);
  });

  it('marks as known every step before the starting level, and none from it on', () => {
    const idsOf = (from: number, to?: number) => PATH_LEVELS.slice(from, to).flatMap(level => level.steps.map(step => step.id));
    expect(stepsBefore(PATH_LEVELS[0].id)).toEqual([]);
    expect(stepsBefore(PATH_LEVELS[3].id)).toEqual(idsOf(0, 3));
    expect(stepsBefore(undefined)).toEqual(idsOf(0));
  });
});
