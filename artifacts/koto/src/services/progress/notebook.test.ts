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

  it('is none at the end of the path', async () => {
    const app = await open({ 'koto:path_progress': Object.fromEntries(STEPS.map(step => [step.id, { testedOut: true }])) });
    expect(app.nextStepIndex(STEPS, app.getPathStepStatuses(STEPS))).toBe(-1);
  });

  it('is not a step that entered the path behind the learner, whose place stays complete', async () => {
    const [first, ...rest] = STEPS;
    const added = { ...first, id: 'aula-nova', added: true as const };
    const steps = [first, added, ...rest];
    const past = await open({ 'koto:path_progress': { [first.id]: { bestScore: 100 }, [rest[0].id]: { testedOut: true } } });
    const statuses = past.getPathStepStatuses(steps);
    expect(statuses['aula-nova'].addedBehind).toBe(true);
    expect(past.nextStepIndex(steps, statuses)).toBe(3);

    const notThere = await open({ 'koto:path_progress': { [first.id]: { bestScore: 100 } } });
    expect(notThere.nextStepIndex(steps, notThere.getPathStepStatuses(steps))).toBe(1);

    const atTheEnd = await open({ 'koto:path_progress': Object.fromEntries(STEPS.map(step => [step.id, { testedOut: true }])) });
    expect(atTheEnd.nextStepIndex(steps, atTheEnd.getPathStepStatuses(steps))).toBe(1);
  });
});
