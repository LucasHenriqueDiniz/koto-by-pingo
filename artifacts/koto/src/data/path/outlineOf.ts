import type { PathLevel, PathOutlineLevel } from '../../types/path';

/** A level's outline: what the home and the landing say about a step, without its lesson. */
export function outlineOf(levels: PathLevel[]): PathOutlineLevel[] {
  return levels.map(({ id, badge, title, summary, steps }) => ({
    id,
    badge,
    title,
    summary,
    steps: steps.map(step => ({
      id: step.id,
      kind: step.kind,
      title: step.title,
      summary: step.summary,
      ...(step.added ? { added: step.added } : {}),
      ...(step.kind === 'kana' ? { kanaIds: step.kanaIds } : {}),
    })),
  }));
}
