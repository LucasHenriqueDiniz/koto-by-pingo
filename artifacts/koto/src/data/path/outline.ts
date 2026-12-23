import type { PathLevelId, PathOutlineLevel, PathOutlineStep } from '../../types/path';
import outline from './outline.json';

/** The path without its lessons, written by scripts/path-outline.mjs. Pages outside /trilha read this, not `./index`. */
export const PATH_OUTLINE = outline as PathOutlineLevel[];

/** Every step of the outline in order, with its level. */
export function outlineSteps(): { level: PathOutlineLevel; step: PathOutlineStep }[] {
  return PATH_OUTLINE.flatMap(level => level.steps.map(step => ({ level, step })));
}

export function outlineHref(levelId: PathLevelId, stepId: string): string {
  return `/trilha/${levelId}/${stepId}`;
}
