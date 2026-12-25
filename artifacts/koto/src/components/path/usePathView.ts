import { useMemo } from 'react';
import { useStrings } from '../../contexts/LocaleContext';
import { PATH_LEVELS, allPathSteps } from '../../data/path';
import { getPathStepStatuses, nextStepIndex, type PathStepStatus } from '../../services/progress/progress.local';
import type { PathLevel, PathStep } from '../../types/path';

/** What both drawings of the path need: where the learner is, and what to say about each step. */
export function usePathView() {
  const t = useStrings().path;
  const steps = useMemo(() => allPathSteps(), []);
  const statuses = useMemo<Record<string, PathStepStatus>>(() => getPathStepStatuses(steps.map(s => s.step)), [steps]);
  const nextIndex = nextStepIndex(steps.map(s => s.step), statuses);
  const isDone = (step: PathStep) => statuses[step.id]?.done ?? false;
  const isPassed = (step: PathStep) => isDone(step) || (statuses[step.id]?.addedBehind ?? false);

  return {
    steps,
    statuses,
    /** The step to go on with, or undefined at the end of the path. */
    next: steps[nextIndex],
    nextIndex,
    started: steps.some(({ step }) => isDone(step) || statuses[step.id]?.started),
    isDone,
    totalDone: steps.filter(({ step }) => isDone(step)).length,
    levelsDone: PATH_LEVELS.filter(level => level.steps.length > 0 && level.steps.every(isPassed)).length,
    levelsTotal: PATH_LEVELS.filter(level => level.steps.length > 0).length,
    /** Every step done, but for those that entered the level after the learner had left it. */
    isComplete: (level: PathLevel) => level.steps.every(isPassed),
    /** Still to do for the level to be complete. */
    leftIn: (level: PathLevel) => level.steps.filter(step => !isPassed(step)).length,
    doneIn: (level: PathLevel) => level.steps.filter(isDone).length,
    /** "7/10 kana dominados", "Melhor nota: 83%", "Já sabia", or what kind of step it is. */
    detailOf: (step: PathStep): string => {
      const status = statuses[step.id];
      if (status?.testedOut) return t.status.testedOut;
      if (status?.addedBehind && !status.started) return t.status.added;
      if (step.kind === 'kana' && status) return t.status.kanaProgress(status.mastered, status.total);
      if (step.kind === 'lesson' && status?.bestScore !== undefined) return t.status.bestScore(status.bestScore);
      return t.kinds[step.kind];
    },
    /** Left halfway: some of its kana answered, or a quiz that fell short. */
    isStarted: (step: PathStep) => !isDone(step) && (statuses[step.id]?.started ?? false),
  };
}

export type PathView = ReturnType<typeof usePathView>;
