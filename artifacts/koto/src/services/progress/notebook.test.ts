import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FakeStorage, contentOf } from '../../test/fakeStorage';
import weekOfPractice from '../../test/progress-2026-12.json';

const SECOND_STEP = ['h-sa', 'h-shi'];
const STEPS = [
  { id: 'como-se-escreve', kind: 'lesson' as const },
  { id: 'hiragana-1', kind: 'kana' as const, kanaIds: ['h-a', 'h-i'] },
  { id: 'hiragana-2', kind: 'kana' as const, kanaIds: SECOND_STEP },
].map(step => ({ ...step, title: { 'pt-BR': '', en: '' }, summary: { 'pt-BR': '', en: '' } }));

async function open(stored: Record<string, unknown> = {}) {
  const storage = new FakeStorage(stored);
  vi.resetModules();
  vi.stubGlobal('localStorage', storage);
  const [progress, handwriting] = await Promise.all([import('./progress.local'), import('./handwriting.local')]);
  return { storage, ...progress, ...handwriting };
}

beforeEach(() => vi.unstubAllGlobals());

describe('the handwriting', () => {
  it('leaves what was stored before as it was', async () => {
    const app = await open(weekOfPractice);
    const before = contentOf(app.storage);
    app.saveHandwriting('h-a', ['M1 1L2 2']);
    const { 'koto:kana_handwriting': hand, ...after } = contentOf(app.storage);
    expect(after).toEqual(before);
    expect(hand).toEqual({ 'h-a': ['M1 1L2 2'] });
    expect(app.getHandwriting()['h-a']).toEqual(['M1 1L2 2']);
  });
});

describe('the front door', () => {
  it('is the invitation until something is studied, and writing あ on it is not study', async () => {
    const app = await open();
    app.saveHandwriting('h-a', ['M1 1L2 2']);
    app.recordTracingPractice('h-a');
    expect(app.hasStudied()).toBe(false);
  });

  it('is the study home for the progress of before the notebook', async () => {
    expect((await open(weekOfPractice)).hasStudied()).toBe(true);
  });
});

describe('the step to go on with', () => {
  it('is the first of all for a newcomer', async () => {
    const app = await open();
    expect(app.nextStepIndex(STEPS, app.getPathStepStatuses(STEPS))).toBe(0);
  });

  it('is the one left halfway, even past a step that was skipped', async () => {
    const app = await open();
    app.recordKanaAttempt(SECOND_STEP[0], true, { mode: 'typing', group: 'basic' });
    expect(app.nextStepIndex(STEPS, app.getPathStepStatuses(STEPS))).toBe(2);
  });

  it('is still the first for a newcomer whose drill asked a few kana of a later step', async () => {
    const app = await open();
    const steps = STEPS.map(step => (step.id === 'hiragana-2' ? { ...step, kanaIds: ['h-sa', 'h-shi', 'h-su', 'h-se', 'h-so'] } : step));
    for (const id of ['h-sa', 'h-su']) app.recordKanaAttempt(id, true, { mode: 'typing', group: 'basic' });
    expect(app.nextStepIndex(steps, app.getPathStepStatuses(steps))).toBe(0);
  });

  it('is none at the end of the path', async () => {
    const app = await open({ 'koto:path_progress': Object.fromEntries(STEPS.map(step => [step.id, { testedOut: true }])) });
    expect(app.nextStepIndex(STEPS, app.getPathStepStatuses(STEPS))).toBe(-1);
  });

  it('is not a step that entered the path behind the learner, whose place stays complete', async () => {
    const [first, ...rest] = STEPS;
    const added = { ...first, id: 'aula-nova', added: '2026-12-26' };
    const steps = [first, added, ...rest];
    const nextFor = async (progress: Record<string, unknown>) => {
      const app = await open({ 'koto:path_progress': progress });
      const statuses = app.getPathStepStatuses(steps);
      return [statuses['aula-nova'].addedBehind, app.nextStepIndex(steps, statuses)];
    };
    const later = rest[0].id;
    expect(await nextFor({ [first.id]: { bestScore: 100 }, [later]: { testedOut: true } })).toEqual([true, 3]);
    // Tried out of curiosity, and not passed: the learner still goes on from where they were.
    expect(await nextFor({ [first.id]: { bestScore: 100 }, [later]: { testedOut: true }, 'aula-nova': { bestScore: 50 } })).toEqual([true, 3]);
    expect(await nextFor({ [first.id]: { bestScore: 100 } })).toEqual([false, 1]);

    // A later step passed since the day it entered, by someone who skipped ahead: the lesson still waits for them.
    const lesson = { ...first, id: 'outra-aula' };
    const skipped = async (completedAt: string) => {
      const app = await open({ 'koto:path_progress': { [lesson.id]: { bestScore: 100, completedAt } } });
      return app.getPathStepStatuses([added, lesson])['aula-nova'].addedBehind;
    };
    expect(await skipped('2026-12-20T10:00:00.000Z')).toBe(true);
    expect(await skipped('2026-12-27T10:00:00.000Z')).toBe(false);

    // The last lesson of a level came after someone finished it: the level stays finished, with nothing done past it.
    const { PATH_OUTLINE } = await import('../../data/path/outline');
    const level = PATH_OUTLINE.find(({ id }) => id === 'nivel-1')!;
    const old = level.steps.filter(step => !step.added);
    const finished = async (done: typeof old) => {
      const app = await open({ 'koto:path_progress': Object.fromEntries(done.map(step => [step.id, { bestScore: 90, completedAt: '2026-12-20T10:00:00.000Z' }])) });
      return app.getPathStepStatuses(level.steps)[level.steps.at(-1)!.id].addedBehind;
    };
    expect(level.steps.at(-1)!.added).toBeDefined();
    expect(await finished(old)).toBe(true);
    expect(await finished(old.slice(0, -1))).toBe(false);

    const atTheEnd = await open({ 'koto:path_progress': Object.fromEntries(STEPS.map(step => [step.id, { testedOut: true }])) });
    expect(atTheEnd.nextStepIndex(steps, atTheEnd.getPathStepStatuses(steps))).toBe(1);
  });
});
