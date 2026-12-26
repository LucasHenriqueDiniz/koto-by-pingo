import { beforeEach, describe, expect, it, vi } from 'vitest';
import { FakeStorage, contentOf, usedBy } from '../../test/fakeStorage';
import { attemptDays } from './history';
// What the version of 2026-12-22 stored for a week of practice: every drill was run in a browser, with
// the clock moved from one day to the next. The file lists the days in `EXPECTED_DAYS`.
import weekOfPractice from '../../test/progress-2026-12.json';

/** Each test gets the services as a new page load would: with the storage as it is and nothing in memory. */
async function open(storage: FakeStorage) {
  vi.resetModules();
  vi.stubGlobal('localStorage', storage);
  const [progress, internals, review, remote] = await Promise.all([
    import('./progress.local'),
    import('./progress.storage'),
    import('../review/review.local'),
    import('./progress.remote'),
  ]);
  return { ...progress, ...internals, ...review, ...remote };
}
type App = Awaited<ReturnType<typeof open>>;

type Attempt = { correct: boolean; timestamp: string; skipped?: boolean; kanaId?: string; kanjiId?: string; vocabId?: string };
const copy = <T>(value: T): T => structuredClone(value);
const week = (): Record<string, any> => copy(weekOfPractice);
const at = (local: string) => vi.setSystemTime(new Date(local));

/** Every number a screen reads from the history. */
function numbers(app: App) {
  return {
    summary: app.getProgressSummary(),
    kana: app.getKanaStatsMap(),
    kanaSkips: app.getKanaSkipMap(),
    kanaMistakes: app.getKanaMistakes(),
    kanaAccuracy: app.getKanaAccuracy(),
    kanaGroups: app.getKanaGroupStats(),
    kanaKu: app.getKanaCharacterStats('h-ku'),
    kanji: app.getKanjiStatsMap(),
    kanjiSkips: app.getKanjiSkipMap(),
    kanjiAccuracy: app.getKanjiAccuracy(),
    kanjiLevels: app.getKanjiLevelStats(),
    vocabAccuracy: app.getVocabAccuracy(),
    words: app.getVocabStats(),
    days: app.getStudyDays(),
    week: app.getWeeklyActivity(),
    calendar: app.getActivityHeatmap(60),
    streak: app.getStudyStreak(),
  };
}

/** The week above, again and again, one attempt after the other up to `count` per history: what a year of practice looks like. */
function longHistory(count: number): Record<string, any> {
  const content = week();
  const start = new Date('2025-12-01T12:00:00-03:00').getTime();
  const end = new Date('2026-12-21T12:00:00-03:00').getTime();
  for (const key of ['koto:kana_progress', 'koto:kanji_progress', 'koto:vocab_progress']) {
    const sample: Attempt[] = content[key].attempts;
    content[key].attempts = Array.from({ length: count }, (_, i) => ({
      ...sample[i % sample.length],
      correct: sample[i % sample.length].correct && i % 7 !== 0,
      timestamp: new Date(start + Math.floor(((end - start) * i) / count)).toISOString(),
    }));
  }
  return content;
}

/** The counts as the old screens made them, by walking the whole list. */
function countByHand(attempts: Attempt[], id: 'kanaId' | 'kanjiId' | 'vocabId') {
  const stats: Record<string, { attempts: number; correct: number }> = {};
  const skips: Record<string, number> = {};
  const days: Record<string, number> = {};
  for (const a of attempts) {
    const key = a[id]!;
    const d = new Date(a.timestamp);
    const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    days[day] = (days[day] ?? 0) + 1;
    if (a.skipped) {
      skips[key] = (skips[key] ?? 0) + 1;
      continue;
    }
    stats[key] ??= { attempts: 0, correct: 0 };
    stats[key].attempts += 1;
    if (a.correct) stats[key].correct += 1;
  }
  return { stats, skips, days };
}

/** `recordKanaAttempt` and `saveSession` as they were in the version of 2026-12-22, for a tab still open on it. */
const oldTab = {
  answerKana(storage: FakeStorage, kanaId: string, correct: boolean) {
    const progress = JSON.parse(storage.getItem('koto:kana_progress') ?? '{"attempts":[],"lastUpdated":""}');
    progress.attempts.push({ kanaId, correct, timestamp: new Date().toISOString(), mode: 'typing', group: 'basic' });
    progress.lastUpdated = new Date().toISOString();
    storage.setItem('koto:kana_progress', JSON.stringify(progress));
  },
  saveSession(storage: FakeStorage, session: Record<string, unknown>) {
    const sessions = JSON.parse(storage.getItem('koto:sessions') ?? '[]');
    sessions.push({ ...session, id: Math.random().toString(36) });
    storage.setItem('koto:sessions', JSON.stringify(sessions));
  },
};

const session = (startedAt: string, itemsCount: number, module: 'kana' | 'kanji' | 'vocabulary' = 'kana') => ({
  module,
  startedAt,
  endedAt: startedAt,
  itemsCount,
  correctCount: 0,
});

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  at('2026-12-22T10:00:00-03:00');
});

describe('sessions already stored once per answer', () => {
  it('count once each, with all their items', async () => {
    const app = await open(new FakeStorage(week()));
    expect(week()['koto:sessions']).toHaveLength(39);
    expect(app.getSessions().map(s => `${s.module} ${s.itemsCount}`)).toEqual(['kana 11', 'kana 12', 'kanji 9', 'kanji 10', 'vocabulary 10', 'kana 5']);
  });

  it('are cleaned in storage by the next answer, and cleaning again changes nothing', async () => {
    const storage = new FakeStorage(week());
    const app = await open(storage);
    app.saveSession(session('2026-12-22T13:00:00.000Z', 1));
    const once = contentOf(storage)['koto:sessions'];
    expect(once).toHaveLength(7);

    const again = await open(storage);
    again.saveSession(session('2026-12-22T13:00:00.000Z', 2));
    const twice = contentOf(storage)['koto:sessions'];
    expect(twice.slice(0, 6)).toEqual(once.slice(0, 6));
    expect(twice[6]).toEqual({ ...once[6], itemsCount: 2 });
  });

  it('stop at a ceiling, and the study days of the ones dropped stay', async () => {
    const content = week();
    const old = Array.from({ length: 3_000 }, (_, i) => ({ ...session(new Date(Date.UTC(2026, 0, 1, 12, i)).toISOString(), 3, 'vocabulary'), id: `s${i}` }));
    content['koto:sessions'] = [...old, ...content['koto:sessions']];
    const storage = new FakeStorage(content);
    const app = await open(storage);
    const days = app.getStudyDays();
    app.saveSession(session('2026-12-22T13:00:00.000Z', 1));
    expect(contentOf(storage)['koto:sessions']).toHaveLength(2_000);
    expect(app.getSessions().at(-1)).toMatchObject({ startedAt: '2026-12-22T13:00:00.000Z' });
    expect(app.getStudyDays()).toEqual(days);
  });
});

describe('a long history', () => {
  it('gives the numbers counted by hand', async () => {
    const content = longHistory(12_000);
    const app = await open(new FakeStorage(content));
    const kana = countByHand(content['koto:kana_progress'].attempts, 'kanaId');
    const kanji = countByHand(content['koto:kanji_progress'].attempts, 'kanjiId');
    expect(app.getKanaStatsMap()).toEqual(kana.stats);
    expect(app.getKanaSkipMap()).toEqual(kana.skips);
    expect(app.getKanjiStatsMap()).toEqual(kanji.stats);
    expect(app.getProgressSummary()).toMatchObject({
      kanaTotal: 12_000,
      kanaCorrect: content['koto:kana_progress'].attempts.filter((a: Attempt) => a.correct).length,
      kanjiTotal: 12_000,
      vocabTotal: 12_000,
      vocabCorrect: content['koto:vocab_progress'].attempts.filter((a: Attempt) => a.correct).length,
    });
  });

  it('keeps every number when its oldest attempts become totals', async () => {
    const storage = new FakeStorage(longHistory(12_000));
    const app = await open(storage);
    // The same three answers, first in the old format, which lists everything, then by the app.
    const now = new Date().toISOString();
    const listed = contentOf(storage);
    listed['koto:kana_progress'].attempts.push({ kanaId: 'h-ku', correct: true, timestamp: now, mode: 'typing', group: 'basic' });
    listed['koto:kanji_progress'].attempts.push({ kanjiId: 'kj-001', correct: false, timestamp: now, mode: 'flashcards', jlptLevel: 'N5' });
    app.recordWordAttempt({ wordId: 'v-001', correct: true, mode: 'flashcards' });
    listed['koto:word_progress'] = contentOf(storage)['koto:word_progress'];
    listed['koto:vocab_progress'].attempts.push({ vocabId: 'v-001', correct: true, timestamp: now });
    app.recordKanaAttempt('h-ku', true, { mode: 'typing', group: 'basic' });
    app.recordKanjiAttempt('kj-001', false, { mode: 'flashcards', jlptLevel: 'N5' });

    const folded = contentOf(storage);
    for (const key of ['koto:kana_progress', 'koto:kanji_progress', 'koto:vocab_progress']) {
      expect(folded[key].attempts).toHaveLength(5_000);
      expect(folded[key].attempts).toEqual(listed[key].attempts.slice(-5_000));
    }
    const after = numbers(app);
    expect(after).toEqual(numbers(await open(new FakeStorage(listed))));
    expect(after.summary.totalAttempts).toBe(36_003);
  });

  it('keeps them again on every answer after that', async () => {
    const storage = new FakeStorage(longHistory(6_000));
    const app = await open(storage);
    const before = app.getProgressSummary();
    const days = app.getStudyDays();
    for (let i = 0; i < 5; i++) app.recordKanaAttempt('h-ku', true);
    expect(contentOf(storage)['koto:kana_progress'].attempts).toHaveLength(5_000);
    expect(app.getProgressSummary()).toMatchObject({ kanaTotal: before.kanaTotal + 5, kanaCorrect: before.kanaCorrect + 5 });
    expect(app.getStudyDays()).toEqual({ ...days, '2026-12-22': 5 });
  });

  it('has a ceiling well under what the browser gives', async () => {
    const content = longHistory(12_000);
    content['koto:sessions'] = Array.from({ length: 5_000 }, (_, i) => ({ ...session(new Date(Date.UTC(2026, 0, 1, 12, i)).toISOString(), 12), id: 'mjhq2v0gd1x8k3p9z' }));
    const storage = new FakeStorage(content, 20_000_000);
    const app = await open(storage);
    app.recordKanaAttempt('h-ku', true);
    app.recordKanjiAttempt('kj-001', true);
    app.recordWordAttempt({ wordId: 'v-001', correct: true, mode: 'flashcards' });
    app.saveSession(session('2026-12-22T13:00:00.000Z', 1));
    expect(usedBy(storage)).toBeLessThan(2_000_000);
  });

  it('loses nothing when the page is killed between two writes', async () => {
    const content = longHistory(6_000);
    content['koto:sessions'].unshift(...Array.from({ length: 2_500 }, (_, i) => ({ ...session(new Date(Date.UTC(2026, 0, 1, 12, i)).toISOString(), 3, 'vocabulary'), id: `s${i}` })));
    const read = (app: App) => ({ kana: app.getKanaStatsMap(), kanji: app.getKanjiProgress(), days: app.getStudyDays() });
    const kanjiCount = ({ kanji }: ReturnType<typeof read>) => Object.values(attemptDays(kanji)).reduce((sum, count) => sum + count, 0);
    const before = read(await open(new FakeStorage(content)));
    for (let writes = 0; writes <= 6; writes++) {
      const storage = new FakeStorage(content);
      const app = await open(storage);
      storage.stopAfter(writes);
      app.recordKanjiAttempt('kj-001', true);
      app.saveSession(session('2026-12-22T13:00:00.000Z', 1));
      app.saveReviewCards({ 'k:人': { box: 1, due: '2026-12-23', seen: 1, lapses: 0 } });

      const after = read(await open(storage));
      expect(after.kana, `after ${writes} writes`).toEqual(before.kana);
      expect([kanjiCount(before), kanjiCount(before) + 1]).toContain(kanjiCount(after));
      for (const [day, count] of Object.entries(before.days)) expect(after.days[day], `${day} after ${writes} writes`).toBe(count);
    }
  });
});

describe('a full browser', () => {
  it('warns once, keeps what was stored and saves again when there is room', async () => {
    const storage = new FakeStorage(week());
    const app = await open(storage);
    const warned = vi.fn();
    app.onProgressNotSaved(warned);
    // Cleans the repeated sessions, so nothing is left to shrink.
    app.saveSession(session('2026-12-22T12:00:00.000Z', 1));
    storage.fill();
    const before = contentOf(storage);
    for (let i = 0; i < 5; i++) app.recordKanaAttempt('h-ku', true, { mode: 'typing' });
    app.saveReviewCards({ 'k:犬': { box: 1, due: '2026-12-23', seen: 1, lapses: 0 } });
    expect(warned).toHaveBeenCalledTimes(1);
    expect(contentOf(storage)).toEqual(before);

    storage.removeItem('fill');
    app.recordKanaAttempt('h-ku', true);
    expect(app.getKanaProgress().attempts).toHaveLength(36);
    expect(warned).toHaveBeenCalledTimes(1);
  });

  it('makes room from the repeated sessions, without a warning', async () => {
    const storage = new FakeStorage(week());
    storage.fill();
    const app = await open(storage);
    const warned = vi.fn();
    app.onProgressNotSaved(warned);
    app.recordKanaAttempt('h-ku', true);
    expect(app.getKanaProgress().attempts).toHaveLength(36);
    expect(contentOf(storage)['koto:sessions']).toHaveLength(6);
    expect(warned).not.toHaveBeenCalled();
  });

  it.each(['koto:kana_progress', 'koto:kanji_progress', 'koto:vocab_progress'])('makes room from %s alone, and every number stays', async key => {
    const { [key]: history } = longHistory(4_000);
    const listed = new FakeStorage({ [key]: history });
    const before = numbers(await open(listed));
    const storage = new FakeStorage({ [key]: history });
    storage.fill();
    const app = await open(storage);
    const warned = vi.fn();
    app.onProgressNotSaved(warned);
    app.saveReviewCards({ 'k:人': { box: 1, due: '2026-12-23', seen: 1, lapses: 0 } });

    expect(warned).not.toHaveBeenCalled();
    expect(Object.keys(app.getReviewCards())).toEqual(['k:人']);
    const after = numbers(app);
    expect(after.days).toEqual({ ...before.days, '2026-12-22': 1 });
    for (const name of ['kana', 'kanaSkips', 'kanaMistakes', 'kanaAccuracy', 'kanaGroups', 'kanji', 'kanjiAccuracy', 'kanjiLevels', 'vocabAccuracy'] as const) {
      expect(after[name], name).toEqual(before[name]);
    }
    expect(after.summary.totalAttempts).toBe(4_000);
  });

  it('waits to be listened to before it counts as warned', async () => {
    const storage = new FakeStorage();
    storage.fill();
    const app = await open(storage);
    app.recordKanaAttempt('h-ku', true);
    const warned = vi.fn();
    app.onProgressNotSaved(warned);
    app.recordKanaAttempt('h-ku', true);
    expect(warned).toHaveBeenCalledTimes(1);
  });
});

describe('study days', () => {
  /** What the week really had, but for the 4 answers of a JLPT round left halfway on the 21st, which stored no date. */
  const EXPECTED_DAYS = {
    '2026-12-14': 16 + 5, // kana typing, and a lesson passed
    '2026-12-15': 8, // the same kana drill, before midnight
    '2026-12-16': 5, // and after
    '2026-12-17': 10 + 10, // a kanji drill, and a JLPT round of kanji
    '2026-12-18': 10, // a JLPT round of words
    '2026-12-20': 12 + 9, // vocabulary, and a mock exam
    '2026-12-21': 6, // kana
  };

  it('start with every kind of practice from before the record, each one once', async () => {
    const app = await open(new FakeStorage(week()));
    expect(app.getStudyDays()).toEqual(EXPECTED_DAYS);
    expect(app.getStudyStreak()).toBe(2);
  });

  it('tell the header when today starts to count', async () => {
    const app = await open(new FakeStorage(week()));
    expect(app.getStreak()).toEqual({ days: 2, today: false });
    const seen: unknown[] = [];
    const stop = app.onProgressChange(() => seen.push(app.getStreak()));
    app.recordKanaAttempt('h-ku', true);
    expect(seen).toEqual([{ days: 3, today: true }]);
    app.resetAllProgress();
    expect(seen.at(-1)).toEqual({ days: 0, today: false });
    stop();
    app.recordKanaAttempt('h-ku', true);
    expect(seen).toHaveLength(2);
  });

  it('are filled only once', async () => {
    const storage = new FakeStorage(week());
    for (let visit = 1; visit <= 3; visit++) {
      const app = await open(storage);
      app.saveReviewCards({ [`k:${visit}`]: { box: 1, due: '2026-12-23', seen: 1, lapses: 0 } });
      expect(app.getStudyDays()).toEqual({ ...EXPECTED_DAYS, '2026-12-22': visit });
    }
  });

  it('never show less than the old screens did', async () => {
    const content = longHistory(12_000);
    const app = await open(new FakeStorage(content));
    const days = app.getStudyDays();
    const old: Record<string, number> = {};
    for (const [key, id] of [['koto:kana_progress', 'kanaId'], ['koto:kanji_progress', 'kanjiId'], ['koto:vocab_progress', 'vocabId']] as const) {
      for (const [day, count] of Object.entries(countByHand(content[key].attempts, id).days)) old[day] = (old[day] ?? 0) + count;
    }
    expect(Object.keys(old).length).toBeGreaterThan(300);
    for (const [day, count] of Object.entries(old)) expect(days[day], day).toBeGreaterThanOrEqual(count);
  });

  const DRILLS: [name: string, answers: number, run: (app: App) => void][] = [
    ['a kana answer', 1, app => app.recordKanaAttempt('h-ku', true)],
    ['a kanji answer', 1, app => app.recordKanjiAttempt('kj-001', false)],
    ['a vocabulary answer', 1, app => app.recordWordAttempt({ wordId: 'v-001', correct: true, mode: 'flashcards' })],
    ['a lesson quiz, passed', 6, app => app.recordPathQuiz('primeiras-palavras', 100, 6)],
    ['a lesson quiz, failed', 6, app => app.recordPathQuiz('primeiras-palavras', 10, 6)],
    ['a JLPT answer', 1, app => app.saveReviewCards({ 'k:人': { box: 1, due: '2026-12-23', seen: 1, lapses: 0 } })],
    [
      'a mock exam',
      9,
      app =>
        app.saveExamAttempt({
          id: 'run',
          examId: 'n5',
          examSlug: 'jlpt-n5-mini',
          startedAt: new Date().toISOString(),
          completedAt: new Date().toISOString(),
          totalQuestions: 9,
          correctAnswers: 3,
          answers: Array.from({ length: 9 }, (_, i) => ({ questionId: `n5-q${i}`, selectedOptionId: 'a', isCorrect: i < 3 })),
        }),
    ],
  ];

  it.each(DRILLS)('count %s, alone', async (_name, answers, run) => {
    const app = await open(new FakeStorage());
    expect(app.getProgressSummary().hasStudied).toBe(false);
    run(app);
    expect(app.getStudyDays()).toEqual({ '2026-12-22': answers });
    expect(app.getStudyStreak()).toBe(1);
    expect(app.getWeeklyActivity().at(-1)).toMatchObject({ date: '2026-12-22', count: answers, isToday: true });
    expect(app.getActivityHeatmap(1).flat().find(day => day.isToday)).toMatchObject({ count: answers });
    expect(app.getProgressSummary().hasStudied).toBe(true);
  });

  it('count the questions answered in a mock exam, not the ones skipped', async () => {
    const answered = [
      { questionId: 'n5-q1', selectedOptionId: 'b', isCorrect: true },
      { questionId: 'n5-q3', selectedOptionId: 'a', isCorrect: false },
    ];
    const exam = { examId: 'exam-n5-mini', examSlug: 'jlpt-n5-mini', totalQuestions: 16, correctAnswers: 1 };
    // The exams of June 2026 also stored the skipped questions, with an empty option.
    const skipped = Array.from({ length: 14 }, (_, i) => ({ questionId: `n5-s${i}`, selectedOptionId: '', isCorrect: false }));
    const june = { ...exam, id: 'june', startedAt: '2026-06-15T15:00:00.000Z', completedAt: '2026-06-15T15:00:00.000Z', answers: [...answered, ...skipped] };
    const app = await open(new FakeStorage({ 'koto:exam_attempts': [june] }));
    const now = new Date().toISOString();
    app.saveExamAttempt({ ...exam, id: 'december', mode: 'timed', startedAt: now, completedAt: now, answers: answered });
    expect(app.getStudyDays()).toEqual({ '2026-06-15': 2, '2026-12-22': 2 });
  });

  it('count a JLPT round by its answers, not again by its session', async () => {
    const app = await open(new FakeStorage());
    for (const card of ['a', 'b', 'c']) app.saveReviewCards({ [`k:${card}`]: { box: 1, due: '2026-12-23', seen: 1, lapses: 0 } });
    app.saveSession(session(new Date().toISOString(), 3, 'kanji'));
    expect(app.getStudyDays()).toEqual({ '2026-12-22': 3 });
  });

  it('turn at local midnight', async () => {
    const app = await open(new FakeStorage());
    at('2026-12-22T23:59:30-03:00');
    app.recordKanaAttempt('h-ku', true);
    app.recordPathQuiz('primeiras-palavras', 100, 6);
    at('2026-12-23T00:00:30-03:00');
    expect(app.getStudyStreak()).toBe(1);
    app.recordKanaAttempt('h-ku', true);
    app.saveReviewCards({ 'k:人': { box: 1, due: '2026-12-24', seen: 1, lapses: 0 } });
    expect(app.getStudyDays()).toEqual({ '2026-12-22': 7, '2026-12-23': 2 });
    expect(app.getStudyStreak()).toBe(2);
    at('2026-12-25T00:00:30-03:00');
    expect(app.getStudyStreak()).toBe(0);
  });

  it('go with everything else on a reset', async () => {
    const storage = new FakeStorage(week());
    const app = await open(storage);
    app.saveReviewCards({ 'k:人': { box: 1, due: '2026-12-23', seen: 1, lapses: 0 } });
    app.resetAllProgress();
    expect(contentOf(storage)).toEqual({});
    expect(app.getProgressSummary().hasStudied).toBe(false);
    expect(app.getStudyStreak()).toBe(0);
  });

  it('do not take a kanji drill for a JLPT round after the kanji progress is reset', async () => {
    const app = await open(new FakeStorage(week()));
    app.resetKanjiProgress();
    expect(app.getStudyDays()).toEqual({ ...EXPECTED_DAYS, '2026-12-17': 10 });
  });

  it('do not take it for one when that reset finds the browser full', async () => {
    const storage = new FakeStorage(week());
    storage.fill();
    const app = await open(storage);
    app.resetKanjiProgress();
    expect(app.getKanjiStatsMap()).toEqual({});
    expect(app.getStudyDays()).toEqual({ ...EXPECTED_DAYS, '2026-12-17': 10 });
  });

  it('leave out the kanji drills that the older version reset', async () => {
    const content = week();
    content['koto:kanji_progress'] = { attempts: [], lastUpdated: '2026-12-19T12:00:00.000Z' };
    content['koto:sessions'] = content['koto:sessions'].filter((s: { startedAt: string }) => s.startedAt !== '2026-12-17T15:30:01.738Z');
    content['koto:review_cards'] = {};
    const { '2026-12-17': _, ...others } = EXPECTED_DAYS;
    expect((await open(new FakeStorage(content))).getStudyDays()).toEqual(others);
  });

  it('do not count an answer or a lesson that was not stored', async () => {
    const storage = new FakeStorage({});
    const app = await open(storage);
    const card = { box: 1, due: '2026-12-23', seen: 1, lapses: 0 };
    app.saveReviewCards({ 'k:一': card });
    storage.fill();
    app.saveReviewCards({ 'k:二': card });
    app.recordPathQuiz('lesson', 100, 5);
    expect(Object.keys(app.getReviewCards())).toEqual(['k:一']);
    expect(app.getPathProgress()).toEqual({});
    expect(app.getStudyDays()).toEqual({ '2026-12-22': 1 });
  });
});

describe('a tab still open on the older version', () => {
  it('writes into the new format without undoing it', async () => {
    const storage = new FakeStorage(longHistory(6_000));
    const app = await open(storage);
    app.recordKanaAttempt('h-ku', true);
    const before = numbers(app);
    oldTab.answerKana(storage, 'h-ku', false);
    oldTab.answerKana(storage, 'h-ku', false);
    for (const items of [1, 2]) oldTab.saveSession(storage, session('2026-12-22T13:00:00.000Z', items));

    expect(app.getProgressSummary()).toMatchObject({ kanaTotal: before.summary.kanaTotal + 2, sessionsCount: before.summary.sessionsCount + 1 });
    expect(app.getKanaMistakes()['h-ku']).toBe(before.kanaMistakes['h-ku'] + 2);
    expect(app.getStudyDays()).toEqual({ ...before.days, '2026-12-22': 3 });

    // And the new version goes on from there.
    app.recordKanaAttempt('h-ku', true);
    app.saveSession(session('2026-12-22T13:00:00.000Z', 3));
    expect(app.getProgressSummary()).toMatchObject({ kanaTotal: before.summary.kanaTotal + 3, sessionsCount: before.summary.sessionsCount + 1 });
    expect(contentOf(storage)['koto:kana_progress'].attempts).toHaveLength(5_000);
    expect(app.getStudyDays()).toEqual({ ...before.days, '2026-12-22': 4 });
  });
});
