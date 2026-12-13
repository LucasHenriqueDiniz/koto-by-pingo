import type { PathLevel, PathLevelId, PathStep } from '../../types/path';
// .ts extensions let the content check import this file under plain Node.
import { level0 } from './level0.ts';
import { level1 } from './level1.ts';

/** A lesson step counts as done from this quiz score up (0–100). */
export const PASS_SCORE = 80;

/** Levels that have no steps yet, but already have tools in the app. */
const n5: PathLevel = {
  id: 'n5',
  badge: 'N5',
  title: { 'pt-BR': 'JLPT N5', en: 'JLPT N5' },
  summary: {
    'pt-BR': 'O primeiro nível do JLPT: kanji básicos, vocabulário do dia a dia e um simulado para medir onde você está.',
    en: 'The first JLPT level: basic kanji, everyday vocabulary and a mock exam to see where you stand.',
  },
  tools: [
    { href: '/kanji/aprender', label: { 'pt-BR': 'Kanji N5 e N4', en: 'N5 and N4 kanji' } },
    { href: '/vocabulario', label: { 'pt-BR': 'Vocabulário', en: 'Vocabulary' } },
    { href: '/simulados/jlpt-n5-mini', label: { 'pt-BR': 'Simulado N5', en: 'N5 mock exam' } },
    { href: '/guias/jlpt-n5-como-funciona', label: { 'pt-BR': 'Como funciona o N5', en: 'How the N5 works' } },
  ],
  steps: [],
};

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
