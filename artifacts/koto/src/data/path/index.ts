import type { PathLevel, PathLevelId, PathStep } from '../../types/path';
// .ts extensions let the content check import this file under plain Node.
import { level0 } from './level0.ts';
import { level1 } from './level1.ts';
import { n5 } from './n5.ts';
import { n4 } from './n4.ts';
import { n3 } from './n3.ts';
import { n2 } from './n2.ts';
import { n1 } from './n1.ts';

export { PASS_SCORE } from './score.ts';

/** The path, in order. A level appears here only when it has steps or tools: no empty "coming soon" levels. */
export const PATH_LEVELS: PathLevel[] = [level0, level1, n5, n4, n3, n2, n1];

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

/** A level's page: the place, with the road of its steps. */
export function levelHref(levelId: PathLevelId): string {
  return `/trilha/${levelId}`;
}

export function stepHref(levelId: PathLevelId, stepId: string): string {
  return `/trilha/${levelId}/${stepId}`;
}
