import { describe, expect, it } from 'vitest';
import { isBuilt } from '../components/path/BuildSentence';
import type { LocalizedText } from '../strings/locale';
import type { BuildQuestion, QuizQuestion } from '../types/path';
import { mockExams } from './mockExams';
import { allPathSteps } from './path';

/** The quiz of every lesson, and the checks in the middle of the text. */
const lessonQuestions: [where: string, question: QuizQuestion][] = allPathSteps().flatMap(({ step }) => {
  const blocks = step.kind === 'lesson' ? step.blocks : step.intro;
  const checks = blocks.flatMap(block => (block.kind === 'check' ? [block.question] : []));
  return [...checks, ...(step.kind === 'lesson' ? step.quiz : [])].map((question): [string, QuizQuestion] => [`${step.id}/${question.id}`, question]);
});

/** Two options that say the same leave a right answer to be marked wrong. */
function alike(where: string, options: LocalizedText[]): string[] {
  return (['pt-BR', 'en'] as const).flatMap(locale => {
    const texts = options.map(option => option[locale].trim().toLowerCase());
    return texts.flatMap((text, i) => (texts.indexOf(text) < i ? [`${where}: "${text}" twice in ${locale}`] : []));
  });
}

/** Whether the sentence can be made with the pieces on the desk, each used once. */
function canBeMade({ pieces, extra }: BuildQuestion, order: string[]): boolean {
  const desk = [...pieces, ...extra];
  return order.every(piece => {
    const i = desk.indexOf(piece);
    if (i >= 0) desk.splice(i, 1);
    return i >= 0;
  });
}

describe('every question has one right answer', () => {
  it('in the lessons', () => {
    const wrong = lessonQuestions.flatMap(([where, question]) => {
      if ('options' in question) {
        return [...(question.options[question.answer] ? [] : [`${where}: the answer is not an option`]), ...alike(where, question.options)];
      }
      return [question.pieces, ...(question.also ?? [])].flatMap(order =>
        canBeMade(question, order) && isBuilt(question, order) ? [] : [`${where}: ${order.join('')} is not taken`],
      );
    });
    expect(lessonQuestions.length).toBeGreaterThan(0);
    expect(wrong).toEqual([]);
  });

  it('in the mock exams', () => {
    const wrong = mockExams.flatMap(exam =>
      exam.sections.flatMap(section =>
        section.questions.flatMap(question => {
          const where = `${exam.slug}/${section.id}/${question.id}`;
          const right = question.options.filter(option => option.id === question.correctOptionId);
          const ids = new Set(question.options.map(option => option.id));
          return [
            ...(right.length === 1 ? [] : [`${where}: ${right.length} options are the right one`]),
            ...(ids.size === question.options.length ? [] : [`${where}: two options with one id`]),
            ...alike(where, question.options.map(option => option.text)),
          ];
        }),
      ),
    );
    expect(wrong).toEqual([]);
  });
});
