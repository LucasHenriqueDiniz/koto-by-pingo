import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getExamBySlug } from '../data/mockExams';
import { examSteps, scoreAttempt } from '../services/exams/examRun';
import { followExamInProgress, getExamInProgress, saveExamInProgress, saveExamTime } from '../services/exams/inProgress.local';
import { getExamAttempts } from '../services/progress/progress.local';
import { FakeStorage, contentOf } from '../test/fakeStorage';
import weekOfPractice from '../test/progress-2026-12.json';
import type { Exam } from '../types/exams';
import { useExamRun } from './useExamRun';

type Run = ReturnType<typeof useExamRun>;

const n5 = getExamBySlug('jlpt-n5-mini')!;
const n4 = getExamBySlug('jlpt-n4-mini')!;
const steps = examSteps(n5);
const KEY = 'koto:exams_in_progress';

let storage: FakeStorage;
const use = (content?: Record<string, unknown>) => {
  storage = new FakeStorage(content);
  vi.stubGlobal('localStorage', storage);
};

/** Opens the exam's page, with nothing in memory. One server render, which needs no DOM: what is stored is what counts. */
function openPage(exam: Exam = n5): Run {
  let run: Run | undefined;
  function Page() {
    run = useExamRun(exam);
    return null;
  }
  renderToString(createElement(Page));
  return run!;
}

/** Answers the first `count` questions right, moving on after each one. The page is then gone, as when a phone kills it. */
function answer(page: Run, count: number, exam: Exam = n5) {
  const all = examSteps(exam);
  for (let i = 0; i < count; i++) {
    vi.advanceTimersByTime(5_000);
    page.answer(all[i].question.correctOptionId);
    if (all[i + 1]) page.moveTo(all[i + 1].key);
  }
}

beforeEach(() => {
  use();
  vi.useFakeTimers({ now: new Date('2026-12-22T10:00:00-03:00') });
});

describe('a mock exam left halfway', () => {
  it('has its mode, answers and question back', () => {
    const page = openPage();
    page.start('timed');
    answer(page, 5);

    const stored = getExamInProgress(n5)!;
    expect(stored).toMatchObject({ mode: 'timed', position: steps[5].key });
    expect(stored.answers).toEqual(Object.fromEntries(steps.slice(0, 5).map(step => [step.key, step.question.correctOptionId])));
  });

  it('is there from the answer on, without waiting for the next question', () => {
    const page = openPage();
    page.start('practice');
    page.answer('a');
    expect(getExamInProgress(n5)).toMatchObject({ mode: 'practice', position: steps[0].key, answers: { [steps[0].key]: 'a' } });
  });

  it('goes on from there, and its result counts the answers from before', () => {
    const first = openPage();
    first.start('timed');
    answer(first, 5);

    const second = openPage();
    second.resume(getExamInProgress(n5)!);
    second.answer(steps[5].question.correctOptionId);
    second.finish();
    expect(getExamAttempts()).toHaveLength(1);
    expect(getExamAttempts()[0]).toMatchObject({ mode: 'timed', correctAnswers: 6, totalQuestions: 16 });
    expect(scoreAttempt(getExamAttempts()[0])).toEqual({ percent: 38, basis: 'exam' });
    expect(getExamInProgress(n5)).toBeNull();
  });

  it('keeps the clock where it stopped, not the time away', () => {
    const page = openPage();
    page.start('timed');
    answer(page, 2);
    saveExamTime(n5, { ...getExamInProgress(n5)!, seconds: 73 });
    vi.advanceTimersByTime(8 * 60 * 60 * 1000);
    expect(getExamInProgress(n5)!.seconds).toBe(73);

    const later = openPage();
    later.resume(getExamInProgress(n5)!);
    later.finish();
    const [{ startedAt, completedAt }] = getExamAttempts();
    expect(new Date(completedAt).getTime() - new Date(startedAt).getTime()).toBe(73_000);
  });

  it('is not offered with nothing answered', () => {
    const page = openPage();
    page.start('timed');
    for (const step of steps) page.moveTo(step.key);
    expect(getExamInProgress(n5)).toBeNull();
    page.finish();
    expect(contentOf(storage)).toEqual({});
  });

  it('does not take the place of another exam', () => {
    const first = openPage(n5);
    first.start('timed');
    answer(first, 3);
    const second = openPage(n4);
    second.start('practice');
    answer(second, 2, n4);
    expect(Object.keys(getExamInProgress(n5)!.answers)).toHaveLength(3);
    expect(Object.keys(getExamInProgress(n4)!.answers)).toHaveLength(2);

    second.finish();
    expect(Object.keys(getExamInProgress(n5)!.answers)).toHaveLength(3);
    expect(getExamInProgress(n4)).toBeNull();
  });

  it('is replaced by a new start only once that one has an answer', () => {
    const page = openPage();
    page.start('timed');
    answer(page, 5);
    vi.advanceTimersByTime(60_000);
    const again = openPage();
    again.start('practice');
    again.moveTo(steps[1].key);
    expect(Object.keys(getExamInProgress(n5)!.answers)).toHaveLength(5);
    again.answer('a');
    expect(getExamInProgress(n5)).toMatchObject({ mode: 'practice', answers: { [steps[1].key]: 'a' } });
  });
});

describe('a mock exam whose questions changed since', () => {
  const stored = (position: string, answers: Record<string, string>) => ({
    [KEY]: { [n5.id]: { id: 'run', mode: 'timed', savedAt: '2026-12-20T12:05:00.000Z', seconds: 60, position, answers } },
  });

  it('goes on with what is still there, from the first question left to answer', () => {
    use(stored('n5-vocab/gone', { [steps[0].key]: 'a', 'n5-vocab/gone': 'b', [steps[1].key]: 'no-such-option' }));
    expect(getExamInProgress(n5)).toMatchObject({ position: steps[1].key, answers: { [steps[0].key]: 'a' } });
    const page = openPage();
    page.resume(getExamInProgress(n5)!);
    page.answer(steps[1].question.correctOptionId);
    page.finish();
    expect(getExamAttempts()[0]).toMatchObject({ totalQuestions: 16, answers: [{ selectedOptionId: 'a' }, { isCorrect: true }] });
  });

  it('is not offered when none of its answers is left', () => {
    use(stored('gone/gone', { 'gone/gone': 'b' }));
    expect(getExamInProgress(n5)).toBeNull();
  });
});

describe('a mock exam in a full browser', () => {
  it('stays to be finished later when its result does not fit', () => {
    const old = weekOfPractice['koto:exam_attempts'];
    use({ 'koto:exam_attempts': old });
    const page = openPage();
    page.start('timed');
    answer(page, 16);
    storage.fill();
    page.finish();
    expect(getExamAttempts()).toEqual(old);
    expect(Object.keys(getExamInProgress(n5)!.answers)).toHaveLength(16);

    storage.removeItem('fill');
    const later = openPage();
    later.resume(getExamInProgress(n5)!);
    later.finish();
    expect(getExamAttempts()).toEqual([...old, expect.objectContaining({ mode: 'timed', correctAnswers: 16, totalQuestions: 16 })]);
    expect(getExamInProgress(n5)).toBeNull();
  });
});

describe('a mock exam open in two tabs', () => {
  it('does not go back to what the tab left behind had', () => {
    const behind = openPage();
    behind.start('timed');
    answer(behind, 2);
    const left = getExamInProgress(n5)!;

    vi.advanceTimersByTime(1_000);
    const ahead = openPage();
    ahead.resume(left);
    ahead.moveTo(steps[7].key);
    ahead.answer('a');
    const now = getExamInProgress(n5)!;
    expect(Object.keys(now.answers)).toHaveLength(3);

    // Closing the first tab stores its clock, and answering in it stores its answers.
    saveExamTime(n5, { ...left, seconds: 900 });
    expect(getExamInProgress(n5)).toEqual(now);
    behind.answer('b');
    expect(Object.keys(getExamInProgress(n5)!.answers)).toHaveLength(4);
    expect(getExamInProgress(n5)!.answers).toMatchObject(now.answers);
  });

  it('does not come back after it was finished in the other one', () => {
    const behind = openPage();
    behind.start('timed');
    answer(behind, 2);
    const left = getExamInProgress(n5)!;
    const ahead = openPage();
    ahead.resume(left);
    ahead.finish();
    saveExamTime(n5, { ...left, seconds: 900 });
    expect(getExamInProgress(n5)).toBeNull();

    // Going on in the tab left behind neither offers it again nor makes it two exams.
    behind.answer('a');
    behind.moveTo(steps[3].key);
    expect(getExamInProgress(n5)).toBeNull();
    behind.finish();
    expect(getExamAttempts()).toMatchObject([{ id: left.id, answers: { length: 3 } }]);
  });

  it('keeps the first answer to a question answered in both', () => {
    const one = openPage();
    one.start('timed');
    answer(one, 2);
    const left = getExamInProgress(n5)!;
    const other = openPage();
    other.resume(left);
    other.answer('a');
    one.answer('b');
    expect(getExamInProgress(n5)!.answers[steps[2].key]).toBe('a');
  });

  it('says that a run replaced by a new start is no longer stored, and keeps what is only on screen', () => {
    const page = openPage();
    page.start('timed');
    answer(page, 3);
    const run = getExamInProgress(n5)!;
    expect(followExamInProgress(n5, run)).toEqual({ run, isStored: true });

    // An answer that did not fit is on screen only.
    const ahead = { ...run, answers: { ...run.answers, [steps[3].key]: 'b' } };
    expect(followExamInProgress(n5, ahead)).toEqual({ run: ahead, isStored: false });

    const again = openPage();
    again.start('timed');
    again.answer('a');
    expect(followExamInProgress(n5, run)).toEqual({ run, isStored: false });
  });
});

it('a run is merged only with itself', () => {
  const run = { id: 'one', mode: 'timed' as const, savedAt: '', seconds: 10, position: steps[0].key, answers: { [steps[0].key]: 'a' } };
  saveExamInProgress(n5, run);
  const other = { ...run, id: 'other', seconds: 1, answers: { [steps[1].key]: 'b' } };
  expect(saveExamInProgress(n5, other).run).toMatchObject({ seconds: 1, answers: { [steps[1].key]: 'b' } });
});
