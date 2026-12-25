import type { LocalizedText } from '../../strings/locale';
import { sameInEveryLocale as ja } from '../../strings/locale';
import type { ChoiceQuestion, PathLevel, PathLevelId } from '../../types/path';
import type { KanaItem } from '../../types/kana';
import { hiragana, katakana } from '../kana';
import { PATH_LEVELS } from './index';

/**
 * The placement test at /trilha/nivelamento: one block per level of the path, easiest first. Level 0 is
 * asked as kana readings; every other level draws one question from each of a few of its lessons, so the
 * test asks only what the path itself teaches. It stops at the first block under PLACEMENT_PASS.
 */

export interface PlacementQuestion {
  id: string;
  /** Absent for kana questions, whose prompt comes from the strings catalogue. */
  prompt?: LocalizedText;
  japanese?: string;
  options: LocalizedText[];
  /** Index into `options`. */
  answer: number;
}

export interface PlacementBlock {
  level: PathLevel;
  questions: PlacementQuestion[];
}

/** A block counts as known from this share of right answers up. */
export const PLACEMENT_PASS = 0.75;

const KANA_PER_SCRIPT = 4;
const LESSON_QUESTIONS: Partial<Record<PathLevelId, number>> = { 'nivel-1': 6 };
const DEFAULT_LESSON_QUESTIONS = 8;

type Random = () => number;

function shuffled<T>(items: readonly T[], random: Random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * The reading asked for a kana. を and ヲ are read "o", as level 0 teaches; the kana table spells them "wo",
 * which is what a keyboard takes. Two kana that read the same never appear as options together.
 */
function reading(item: KanaItem): string {
  return item.romaji === 'wo' ? 'o' : item.romaji;
}

function kanaQuestions(random: Random): PlacementQuestion[] {
  const questions: PlacementQuestion[] = [];
  for (const script of [hiragana, katakana]) {
    const basic = script.filter(item => item.group === 'basic');
    for (const item of shuffled(basic, random).slice(0, KANA_PER_SCRIPT)) {
      const answer = reading(item);
      const others = [...new Set(shuffled(basic, random).map(reading))].filter(romaji => romaji !== answer).slice(0, 3);
      const options = shuffled([answer, ...others], random);
      questions.push({ id: `kana-${item.id}`, japanese: item.character, options: options.map(ja), answer: options.indexOf(answer) });
    }
  }
  return questions;
}

/** One question from each of `count` lessons of the level, chosen at random, with the options shuffled. */
function lessonQuestions(level: PathLevel, count: number, random: Random): PlacementQuestion[] {
  const lessons = level.steps.flatMap(step => {
    // Only what can be picked, and that needs nothing but its own words.
    const quiz = step.kind === 'lesson' ? step.quiz.filter((q): q is ChoiceQuestion => 'options' in q && !q.clock) : [];
    return quiz.length > 0 ? [{ id: step.id, quiz }] : [];
  });
  return shuffled(lessons, random)
    .slice(0, count)
    .map(step => {
      const question = shuffled(step.quiz, random)[0];
      const order = shuffled(question.options.map((_, i) => i), random);
      return {
        id: `${step.id}/${question.id}`,
        prompt: question.prompt,
        japanese: question.japanese,
        options: order.map(i => question.options[i]),
        answer: order.indexOf(question.answer),
      };
    });
}

/** A fresh test: new questions each time it is called. */
export function buildPlacementBlocks(random: Random = Math.random): PlacementBlock[] {
  return PATH_LEVELS.filter(level => level.steps.length > 0).map(level => ({
    level,
    questions:
      level.id === 'nivel-0'
        ? kanaQuestions(random)
        : lessonQuestions(level, LESSON_QUESTIONS[level.id] ?? DEFAULT_LESSON_QUESTIONS, random),
  }));
}

export function blockPassed(right: number, total: number): boolean {
  return total > 0 && right / total >= PLACEMENT_PASS;
}

/** The steps to mark as tested out when the learner starts at `start`: every step of every earlier level, or all of them. */
export function stepsBefore(start: PathLevelId | undefined): string[] {
  const ids: string[] = [];
  for (const level of PATH_LEVELS) {
    if (level.id === start) break;
    ids.push(...level.steps.map(step => step.id));
  }
  return ids;
}
