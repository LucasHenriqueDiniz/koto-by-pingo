import type { PathLevel, PathLevelId, PathStep } from '../../types/path';
// .ts extensions let the content check import this file under plain Node.
import { level0 } from './level0.ts';
import { level1 } from './level1.ts';
import { n5 } from './n5.ts';

/** A lesson step counts as done from this quiz score up (0–100). */
export const PASS_SCORE = 80;

/** A level with no steps yet, but with tools already in the app. */
const n4: PathLevel = {
  id: 'n4',
  badge: 'N4',
  title: { 'pt-BR': 'JLPT N4', en: 'JLPT N4' },
  summary: {
    'pt-BR': 'O segundo nível: mais kanji, frases do cotidiano e um simulado no formato do exame.',
    en: 'The second level: more kanji, everyday sentences and a mock exam in the test format.',
  },
  tools: [
    { href: '/kanji/treinar', label: { 'pt-BR': 'Treino de kanji', en: 'Kanji practice' } },
    { href: '/simulados/jlpt-n4-mini', label: { 'pt-BR': 'Simulado N4', en: 'N4 mock exam' } },
  ],
  steps: [],
};

/** The path, in order. A level appears here only when it has steps or tools: no empty "coming soon" levels. */
export const PATH_LEVELS: PathLevel[] = [level0, level1, n5, n4];

export function getPathLevel(id: string): PathLevel | undefined {
  return PATH_LEVELS.find(level => level.id === id);
}

export function findPathStep(levelId: string, stepId: string): { level: PathLevel; step: PathStep; index: number } | undefined {
  const level = getPathLevel(levelId);
  if (!level) return undefined;
  const index = level.steps.findIndex(step => step.id === stepId);
  return index === -1 ? undefined : { level, step: level.steps[index], index };
}

/** Every step of the path in order, with its level. */
export function allPathSteps(): { level: PathLevel; step: PathStep }[] {
  return PATH_LEVELS.flatMap(level => level.steps.map(step => ({ level, step })));
}

export function stepHref(levelId: PathLevelId, stepId: string): string {
  return `/trilha/${levelId}/${stepId}`;
}
