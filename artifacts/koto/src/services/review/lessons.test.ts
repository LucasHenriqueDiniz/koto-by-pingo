import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FakeStorage } from '../../test/fakeStorage';

/** The services as a new page load gets them, over a path progress with these lessons passed. */
async function open(storage: FakeStorage) {
  vi.resetModules();
  vi.stubGlobal('localStorage', storage);
  const [lessons, progress, storageOf, { outlineSteps }] = await Promise.all([import('./lessons.local'), import('../progress/progress.local'), import('../progress/progress.storage'), import('../../data/path/outline')]);
  return { ...lessons, ...progress, ...storageOf, lessons: outlineSteps().filter(({ step }) => step.kind === 'lesson').map(({ step }) => step.id) };
}

const at = (local: string) => vi.setSystemTime(new Date(local));
const passed = (ids: string[], completedAt: string) => ({ 'koto:path_progress': Object.fromEntries(ids.map(id => [id, { bestScore: 90, completedAt }])) });
const { lessons } = await open(new FakeStorage());

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  at('2027-01-10T10:00:00');
});

describe('who studied before the letter existed', () => {
  it('gets forty lessons at three a day', async () => {
    const ids = lessons.slice(0, 40);
    const app = await open(new FakeStorage(passed(ids, '2026-12-15T12:00:00.000Z')));
    const seen: string[] = [];
    for (let day = 10; day < 24; day++) {
      at(`2027-01-${day}T10:00:00`);
      const letter = app.getLetter();
      expect(letter.length).toBeLessThanOrEqual(3);
      // Wrong or right, an answer takes no second place on the same day.
      for (const id of letter) app.answerLetter(id, true);
      expect(app.getLetter()).toEqual([]);
      seen.push(...letter);
    }
    expect(new Set(seen).size).toBeGreaterThan(20);
  });

  it('keeps the limit after weeks away', async () => {
    const app = await open(new FakeStorage(passed(lessons.slice(0, 40), '2026-12-15T12:00:00.000Z')));
    app.getLetter();
    at('2027-03-20T10:00:00');
    expect(app.getLetter()).toHaveLength(3);
  });

  it('is not asked about a lesson the placement test skipped', async () => {
    const app = await open(new FakeStorage({ 'koto:path_progress': { [lessons[0]]: { testedOut: true } } }));
    expect(app.getLetter()).toEqual([]);
  });
});

describe('the day', () => {
  it('turns at the learner’s midnight, not at 24 hours', async () => {
    const app = await open(new FakeStorage());
    at('2027-01-10T23:50:00');
    app.recordPathQuiz(lessons[0], 100, 5);
    expect(app.getLetter()).toEqual([]);
    at('2027-01-11T00:05:00');
    expect(app.getLetter()).toEqual([lessons[0]]);
  });

  it('put off, stays off until the next one', async () => {
    const app = await open(new FakeStorage(passed(lessons.slice(0, 2), '2027-01-05T12:00:00.000Z')));
    expect(app.getLetter()).toHaveLength(2);
    app.skipLetter();
    at('2027-01-10T23:59:00');
    expect(app.getLetter()).toEqual([]);
    expect(app.letterSkipped()).toBe(true);
    at('2027-01-11T00:01:00');
    expect(app.getLetter()).toHaveLength(2);
    expect(app.letterSkipped()).toBe(false);
  });

  it('survives a clock that was ahead', async () => {
    const app = await open(new FakeStorage());
    at('2031-05-01T10:00:00');
    app.recordPathQuiz(lessons[0], 100, 5);
    app.getLetter();
    at('2031-05-02T10:00:00');
    app.answerLetter(lessons[0], true);
    at('2027-01-12T10:00:00');
    expect(app.getLetter()).toEqual([lessons[0]]);
    expect(app.answerLetter(lessons[0], true)).toBe(7);
    expect(app.getLetter()).toEqual([]);
  });
});

describe('an answer', () => {
  it('sends the lesson further when right and to tomorrow when wrong, and never touches its score', async () => {
    const app = await open(new FakeStorage(passed([lessons[0]], '2027-01-05T12:00:00.000Z')));
    const before = app.getPathProgress();
    expect(app.getLetter()).toEqual([lessons[0]]);
    expect(app.answerLetter(lessons[0], true)).toBe(3);
    at('2027-01-13T10:00:00');
    expect(app.answerLetter(lessons[0], true)).toBe(7);
    at('2027-01-20T10:00:00');
    expect(app.answerLetter(lessons[0], false)).toBe(1);
    expect(app.getPathProgress()).toEqual(before);
  });

  it('given twice on a day, as in two tabs, counts once', async () => {
    const app = await open(new FakeStorage(passed([lessons[0]], '2027-01-05T12:00:00.000Z')));
    app.getLetter();
    app.answerLetter(lessons[0], true);
    expect(app.answerLetter(lessons[0], true)).toBe(3);
    expect(app.timesReviewed(lessons[0])).toBe(1);
  });

  it('counts in the study of the day, and goes with the rest of the progress', async () => {
    const app = await open(new FakeStorage(passed([lessons[0]], '2027-01-05T12:00:00.000Z')));
    app.getLetter();
    app.answerLetter(lessons[0], true);
    expect(app.getStudyDays()['2027-01-10']).toBe(1);
    app.resetAllProgress();
    expect(app.getLetter()).toEqual([]);
  });
});
