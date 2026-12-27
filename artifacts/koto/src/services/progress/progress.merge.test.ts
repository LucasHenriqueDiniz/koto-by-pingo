import { describe, expect, it } from 'vitest';
import { foldAttempts, tallyItems } from './history';
import { changesSince, eraseBefore, joinProgress, type Progress } from './progress.merge';
import type { KanaAttemptRecord } from './progress.types';

const KEEP = { attempts: 5_000, sessions: 2_000 };
const EMPTY: Progress = {
  kana: { attempts: [], lastUpdated: '' },
  kanji: { attempts: [], lastUpdated: '' },
  vocab: { attempts: [], lastUpdated: '' },
  words: {},
  exams: [],
  sessions: [],
  path: {},
  lessonCards: {},
  cards: {},
  days: {},
};

const minute = (n: number) => new Date(Date.UTC(2026, 11, 1, 12, n)).toISOString();
const kana = (n: number, kanaId = 'h-a', correct = true): KanaAttemptRecord => ({ kanaId, correct, timestamp: minute(n) });
const word = (attempts: number, correct: number, lastSeen = minute(0)) => ({ wordId: 'w', attempts, correct, lastSeen, weakReasons: { reading: attempts - correct, meaning: 0, listening: 0, typing: 0 } });
const exam = (id: string, answers: number, mode?: 'timed') => ({
  id, examId: 'e', examSlug: 'n5', startedAt: minute(0), completedAt: minute(9), totalQuestions: 5, correctAnswers: 1, ...(mode ? { mode } : {}),
  answers: Array.from({ length: answers }, (_, i) => ({ questionId: `q${i}`, selectedOptionId: 'a', isCorrect: i === 0 })),
});
const session = (itemsCount: number) => ({ id: String(itemsCount), module: 'kana' as const, startedAt: minute(0), endedAt: minute(itemsCount), itemsCount, correctCount: 1 });
const card = (seen: number, due: string, box = 2) => ({ box, due, seen, lapses: 0 });

const A: Progress = {
  kana: { attempts: [kana(1), kana(3, 'h-chi'), kana(3, 'h-chi')], lastUpdated: minute(3) },
  kanji: { attempts: [{ kanjiId: 'k', correct: true, timestamp: minute(5) }], lastUpdated: minute(5) },
  vocab: { attempts: [], lastUpdated: '' },
  words: { w: word(4, 2), onlyA: { ...word(1, 1), wordId: 'onlyA' } },
  exams: [exam('a', 3)],
  sessions: [session(4)],
  path: { s1: { bestScore: 60 }, s2: { bestScore: 90, completedAt: minute(50) } },
  lessonCards: { s2: card(1, '2026-12-05') },
  cards: { tie: card(2, '2026-12-09'), more: card(5, '2026-12-20') },
  days: { '2026-12-01': 4, '2026-12-02': 1 },
};
const B: Progress = {
  kana: { attempts: [kana(1), kana(2, 'h-i', false), kana(3, 'h-chi')], lastUpdated: minute(3) },
  kanji: { attempts: [], lastUpdated: '' },
  vocab: { attempts: [{ vocabId: 'v', correct: true, timestamp: minute(7) }], lastUpdated: minute(7) },
  words: { w: word(3, 3) },
  exams: [exam('b', 2, 'timed')],
  sessions: [session(9)],
  path: { s1: { testedOut: true }, s2: { bestScore: 80, completedAt: minute(10) }, s3: { bestScore: 40 } },
  lessonCards: { s2: card(2, '2026-12-08') },
  cards: { tie: card(2, '2026-12-07'), more: card(1, '2026-12-02') },
  days: { '2026-12-01': 6 },
};

/** Without what each device names by itself. */
const plain = (p: Progress) => ({ ...p, exams: p.exams.map(({ id, ...rest }) => rest), sessions: p.sessions.map(({ id, ...rest }) => rest) });

describe('joining two devices', () => {
  it('follows the rule of each kind of record', () => {
    const joined = joinProgress(A, B, KEEP);
    expect(joined.kana.attempts).toEqual([kana(1), kana(2, 'h-i', false), kana(3, 'h-chi'), kana(3, 'h-chi')]);
    expect(joined.words.w).toEqual(word(4, 2));
    expect(joined.exams).toEqual([exam('a', 3, 'timed')]);
    expect(joined.sessions.map(s => s.itemsCount)).toEqual([9]);
    expect(joined.path).toEqual({ s1: { bestScore: 60, testedOut: true }, s2: { bestScore: 90, completedAt: minute(10) }, s3: { bestScore: 40 } });
    expect(joined.lessonCards.s2.seen).toBe(2);
    expect(joined.cards).toEqual({ tie: card(2, '2026-12-07'), more: card(5, '2026-12-20') });
    expect(joined.days).toEqual({ '2026-12-01': 6, '2026-12-02': 1 });
  });

  it('gives the same in either order, and changes nothing the second time', () => {
    const joined = joinProgress(A, B, KEEP);
    expect(plain(joinProgress(B, A, KEEP))).toEqual(plain(joined));
    expect(joinProgress(joined, B, KEEP)).toEqual(joined);
    expect(joinProgress(joined, A, KEEP)).toEqual(joined);
    expect(joinProgress(EMPTY, joined, KEEP)).toEqual(joined);
    expect(changesSince(joined, joined, 100)).toEqual([]);
  });

  it('does not take the date of a clock that was wrong for the first pass', () => {
    const wrong = { ...EMPTY, path: { s: { completedAt: '1970-01-01T00:00:00.000Z' } } };
    const right = { ...EMPTY, path: { s: { completedAt: minute(1) } } };
    for (const joined of [joinProgress(wrong, right, KEEP), joinProgress(right, wrong, KEEP)]) expect(joined.path.s.completedAt).toBe(minute(1));
  });
});

describe('attempts that became totals', () => {
  const answered = (p: Progress) => Object.values(tallyItems(p.kana, a => a.kanaId)).reduce((sum, item) => sum + item.attempts, 0);
  const with_ = (attempts: KanaAttemptRecord[], keep = Infinity): Progress => ({
    ...EMPTY,
    kana: foldAttempts({ attempts, lastUpdated: attempts.at(-1)?.timestamp ?? '' }, keep, a => a.kanaId),
  });
  const range = (from: number, to: number) => Array.from({ length: to - from }, (_, i) => kana(from + i, i % 2 ? 'h-a' : 'h-i'));

  it('are not counted again when the other device still lists them', () => {
    const folded = with_(range(0, 20), 5);
    const listed = with_(range(0, 20));
    for (const [a, b] of [[folded, listed], [listed, folded]]) {
      const joined = joinProgress(a, b, KEEP);
      expect(answered(joined)).toBe(20);
      expect(joined.kana.attempts).toHaveLength(5);
    }
  });

  it('stay exact while two devices keep up with each other, however little each lists', () => {
    const keep = { attempts: 6, sessions: 10 };
    let phone = EMPTY;
    let laptop = EMPTY;
    let account = EMPTY;
    for (let round = 0; round < 60; round++) {
      const device = round % 3 === 0 ? phone : laptop;
      const practised = joinProgress(device, with_(range(round * 4, round * 4 + 4)), keep);
      account = joinProgress(practised, account, keep);
      if (round % 3 === 0) phone = account;
      else laptop = account;
      expect(answered(account)).toBe((round + 1) * 4);
    }
  });

  it('never show less than one of the devices did, nor more than was answered', () => {
    const a = with_(range(0, 30), 5);
    const b = with_(range(40, 60), 5);
    for (const joined of [joinProgress(a, b, KEEP), joinProgress(b, a, KEEP)]) {
      expect(answered(joined)).toBeGreaterThanOrEqual(30);
      expect(answered(joined)).toBeLessThanOrEqual(50);
    }
  });

  it('are read right from the version that did not write their date', () => {
    const old = with_(range(0, 20), 5);
    delete old.kana.archive!.before;
    expect(answered(joinProgress(old, with_(range(0, 20)), KEEP))).toBe(20);
  });

  it('keep out of the list what a clock set to the past wrote later', () => {
    const late = with_(range(0, 20), 5);
    late.kana.attempts.push({ kanaId: 'h-a', correct: true, timestamp: '2020-01-01T00:00:00.000Z' });
    const joined = joinProgress(late, with_(range(0, 20)), KEEP);
    expect(answered(joined)).toBe(21);
    expect(answered(joinProgress(joined, late, KEEP))).toBe(21);
  });
});

describe('what goes to the account', () => {
  it('is only what it does not have, in parts, with the attempts of one instant together', () => {
    const joined = joinProgress(A, B, KEEP);
    const sent = changesSince(joined, B, 2);
    expect(sent.flatMap(part => part.kana ?? [])).toEqual([kana(3, 'h-chi'), kana(3, 'h-chi')]);
    expect(sent.flatMap(part => part.words ?? [])).toHaveLength(2);
    expect(sent.flatMap(part => part.path ?? []).map(row => (row as { stepId: string }).stepId)).toEqual(['s1', 's2']);
    expect(sent.flatMap(part => part.sessions ?? [])).toEqual([]);
    expect(sent.length).toBeGreaterThan(3);
  });
});

describe('erased on another device', () => {
  const at = new Date(minute(4));
  const now = new Date(minute(60 * 24 * 3));

  it('takes what is from before, and what cannot say when it is from', () => {
    const progress: Progress = {
      ...A,
      kana: { attempts: [kana(1), kana(5), { ...kana(6), timestamp: '2031-01-01T00:00:00.000Z' }], lastUpdated: minute(5), archive: { items: { 'h-a': [9, 9, 0] }, days: {} } },
      vocab: { attempts: [{ vocabId: 'w', correct: true, timestamp: minute(2) }, { vocabId: 'w', correct: false, timestamp: minute(6) }], lastUpdated: '' },
      cards: { before: card(3, '2026-12-04'), after: card(3, '2026-12-06') },
      days: { '2026-12-01': 3, '2026-12-02': 2 },
    };
    const left = eraseBefore(progress, 'all', at, now);
    expect(left.kana).toEqual({ attempts: [kana(5)], lastUpdated: minute(5) });
    expect(left.words).toEqual({ w: { ...word(1, 0), weakReasons: { reading: 0, meaning: 0, listening: 0, typing: 0 } } });
    expect([left.path, left.lessonCards]).toEqual([{ s2: A.path.s2 }, A.lessonCards]);
    expect([Object.keys(left.cards), left.days, left.sessions]).toEqual([['after'], { '2026-12-02': 2 }, []]);
  });

  it('takes only kana when only kana was erased', () => {
    expect(eraseBefore(A, 'kana', at, now)).toEqual({ ...A, kana: { attempts: [], lastUpdated: A.kana.lastUpdated } });
  });
});
