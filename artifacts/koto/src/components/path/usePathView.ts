import { useMemo } from 'react';
import { useStrings } from '../../contexts/LocaleContext';
import { PATH_LEVELS, allPathSteps } from '../../data/path';
import { getPathStepStatuses, type PathStepStatus } from '../../services/progress/progress.local';
import type { PathLevel, PathStep } from '../../types/path';

/** What both drawings of the path need: where the learner is, and what to say about each step. */
export function usePathView() {
  const t = useStrings().path;
  const steps = useMemo(() => allPathSteps(), []);
  const statuses = useMemo<Record<string, PathStepStatus>>(() => getPathStepStatuses(steps.map(s => s.step)), [steps]);
  const nextIndex = steps.findIndex(({ step }) => !statuses[step.id]?.done);
  const isDone = (step: PathStep) => statuses[step.id]?.done ?? false;

  return {
    steps,
    statuses,
    /** The first step not done, or undefined at the end of the path. */
    next: steps[nextIndex],
    nextIndex,
    started: steps.some(({ step }) => isDone(step)),
    isDone,
    totalDone: steps.filter(({ step }) => isDone(step)).length,
    levelsDone: PATH_LEVELS.filter(level => level.steps.length > 0 && level.steps.every(isDone)).length,
    levelsTotal: PATH_LEVELS.filter(level => level.steps.length > 0).length,
    doneIn: (level: PathLevel) => level.steps.filter(isDone).length,
    /** "7/10 kana dominados", "Melhor nota: 83%", "Já sabia", or what kind of step it is. */
    detailOf: (step: PathStep): string => {
      const status = statuses[step.id];
      if (status?.testedOut) return t.status.testedOut;
      if (step.kind === 'kana' && status) return t.status.kanaProgress(status.mastered, status.total);
      if (step.kind === 'lesson' && status?.bestScore !== undefined) return t.status.bestScore(status.bestScore);
      return t.kinds[step.kind];
    },
    /** Under way, but not done: some kana mastered, or a quiz that fell short. */
    isStarted: (step: PathStep) => {
      const status = statuses[step.id];
      return !status?.done && ((status?.mastered ?? 0) > 0 || status?.bestScore !== undefined);
    },
  };
}

export type PathView = ReturnType<typeof usePathView>;
