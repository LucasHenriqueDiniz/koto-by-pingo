import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { readAccount, resetProgress, writeAccount } from './handlers/account.ts';
import { syncProgress } from './handlers/progress.ts';
import { accountChangesSchema, syncPayloadSchema } from './schemas.ts';
import { testDatabase } from './testing/database.ts';

function account() {
  const { db, env } = testDatabase(fileURLToPath(new URL('../migrations', import.meta.url)));
  db.exec("INSERT INTO users (id, display_name) VALUES ('u1', 'Test'), ('u10', 'Other')");
  return {
    db,
    env,
    read: async (since: number | null = null, user = 'u1') => (await readAccount(env, user, null, since)).json() as Promise<any>,
    write: (changes: unknown, user = 'u1') => writeAccount(env, user, null, accountChangesSchema.parse(changes)),
  };
}

const AT = '2026-12-20T12:00:00.000Z';
const LATER = '2026-12-21T12:00:00.000Z';
const card = { box: 2, due: '2026-12-24', seen: 4, lapses: 1 };

/** One of everything, twins of the same millisecond included. */
const everything = {
  baseRevision: 0,
  kana: [
    { kanaId: 'h-chi', correct: true, timestamp: AT, mode: 'word_builder', group: 'basic' },
    { kanaId: 'h-chi', correct: false, timestamp: AT, skipped: true },
  ],
  kanji: [{ kanjiId: 'k1', correct: true, timestamp: AT, mode: 'flashcards', jlptLevel: 'N5' }],
  vocab: [{ vocabId: 'v1', correct: true, timestamp: AT }],
  archives: [{ module: 'kana', before: AT, items: { 'h-a': [3, 2, 1] }, days: { '2026-12-01': 4 } }],
  words: [{ wordId: 'v1', attempts: 2, correct: 1, lastSeen: AT, weakReasons: { reading: 1, meaning: 0, listening: 0, typing: 0 } }],
  exams: [
    {
      examId: 'e', examSlug: 'n5', startedAt: AT, completedAt: LATER, mode: 'timed', totalQuestions: 12, correctAnswers: 1,
      answers: Array.from({ length: 12 }, (_, i) => ({ questionId: `q${i}`, selectedOptionId: i ? 'a' : '', isCorrect: i === 1 })),
    },
  ],
  sessions: [{ module: 'kana', startedAt: AT, endedAt: LATER, itemsCount: 2, correctCount: 1 }],
  path: [{ stepId: 's1', bestScore: 80, completedAt: AT, review: card }, { stepId: 's2', testedOut: true }],
  cards: [{ cardId: 'k:日', ...card }],
  days: [{ day: '2026-12-20', answers: 5 }],
};

test('what a device sends is read back whole, and only by its account', async () => {
  const { read, write } = account();
  assert.equal((await write(everything)).status, 200);
  const { now, ...stored } = await read();
  assert.ok(Date.parse(now));
  assert.deepEqual(stored, {
    revision: 1,
    resets: { all: null, kana: null, kanji: null },
    kana: [['h-chi', 1, AT, 0, 'word_builder', 'basic'], ['h-chi', 0, AT, 1, null, null]],
    kanji: [['k1', 1, AT, 0, 'flashcards', 'N5']],
    vocab: [['v1', 1, AT]],
    archives: { kana: { before: AT, items: { 'h-a': [3, 2, 1] }, days: { '2026-12-01': 4 } } },
    words: [['v1', 2, 1, AT, 1, 0, 0, 0]],
    exams: [{ ...everything.exams[0], answers: everything.exams[0].answers.map(a => [a.questionId, a.selectedOptionId, Number(a.isCorrect)]) }],
    sessions: [['kana', AT, LATER, 2, 1]],
    path: [['s1', 80, AT, 0, 2, '2026-12-24', 4, 1], ['s2', null, null, 1, null, null, 0, 0]],
    cards: [['k:日', 2, '2026-12-24', 4, 1]],
    days: [['2026-12-20', 5]],
  });

  // An id that starts with the other's is another account, with nothing in it.
  const other = await read(null, 'u10');
  assert.deepEqual([other.revision, other.kana, other.exams, other.sessions, other.archives], [0, [], [], [], {}]);
});

test('the same rows again change nothing', async () => {
  const { read, write } = account();
  await write(everything);
  const before = await read();
  assert.equal((await write({ ...everything, baseRevision: 1 })).status, 200);
  const after = await read();
  assert.deepEqual({ ...after, now: 0, revision: 0 }, { ...before, now: 0, revision: 0 });
});

test('a write made on an old revision is refused and leaves nothing behind', async () => {
  const { read, write } = account();
  await write({ baseRevision: 0, days: [{ day: '2026-12-20', answers: 5 }] });
  const refused = await write({ baseRevision: 0, days: [{ day: '2026-12-20', answers: 1 }, { day: '2026-12-21', answers: 1 }] });
  assert.equal(refused.status, 409);
  const { revision, days } = await read();
  assert.deepEqual([revision, days], [1, [['2026-12-20', 5]]]);
});

test('a device that is up to date is told so without the progress', async () => {
  const { read, write } = account();
  await write(everything);
  const { now, ...answer } = await read(1);
  assert.deepEqual(answer, { revision: 1, unchanged: true });
  assert.equal((await read(0)).kana.length, 2);
});

test('an attempt the totals already count is not handed out', async () => {
  const { read, write } = account();
  await write(everything);
  await write({ baseRevision: 1, archives: [{ module: 'kana', before: LATER, items: { 'h-chi': [1, 1, 1] }, days: {} }] });
  assert.deepEqual((await read()).kana, []);
});

test('one bad row does not hold the others back', async () => {
  const { read, write } = account();
  await write({ baseRevision: 0, kana: [{ kanaId: 'h-a', correct: true, timestamp: 'yesterday' }, { kanaId: 'h-i', correct: true, timestamp: AT }] });
  assert.deepEqual((await read()).kana.map((row: unknown[]) => row[0]), ['h-i']);
});

test('a reset empties the account, dates it by when it was asked and makes other devices read again', async () => {
  const { db, env, read, write } = account();
  await write(everything);
  await write(everything, 'u10');
  await resetProgress(env, 'u1', null, 'all', 3_600_000);
  const { resets, revision, now, ...rest } = await read();
  assert.ok(Math.abs(Date.parse(now) - Date.parse(resets.all) - 3_600_000) < 5_000);
  assert.equal(revision, 2);
  assert.deepEqual(Object.values(rest).map(part => Object.keys(part as object).length), Array(Object.keys(rest).length).fill(0));
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM exam_answers').get()!.n, 12);
  assert.equal((await write({ ...everything, baseRevision: 1 })).status, 409);

  // An older request that arrives later does not move the date back.
  await resetProgress(env, 'u1', null, 'all', 7_200_000);
  assert.equal((await read()).resets.all, resets.all);
});

test('a reset of kana, or of kanji, leaves the rest', async () => {
  for (const scope of ['kana', 'kanji'] as const) {
    const { env, read, write } = account();
    await write(everything);
    const before = await read();
    await resetProgress(env, 'u1', null, scope);
    const after = await read();
    assert.ok(after.resets[scope]);
    assert.deepEqual(after[scope], []);
    assert.deepEqual({ ...after, [scope]: 0, archives: 0, resets: 0, revision: 0, now: 0 }, { ...before, [scope]: 0, archives: 0, resets: 0, revision: 0, now: 0 });
    assert.deepEqual(Object.keys(after.archives), scope === 'kana' ? [] : ['kana']);
  }
});

test('the site of before still syncs, is seen by the new one, and does not bring back what was erased', async () => {
  const { env, read } = account();
  const payload = syncPayloadSchema.parse({ kana: everything.kana, wordProgress: everything.words, exams: everything.exams, sessions: everything.sessions });
  await syncProgress(env, 'u1', null, payload);
  const first = await read();
  assert.deepEqual([first.revision, first.kana.length, first.words.length, first.exams[0].mode, first.sessions.length], [1, 2, 1, 'timed', 1]);

  await resetProgress(env, 'u1', null);
  const later = new Date(Date.now() + 1_000).toISOString();
  await syncProgress(env, 'u1', null, {
    ...payload,
    kana: [...payload.kana!, { kanaId: 'h-u', correct: true, timestamp: later }],
    // Seen again after the reset, with the answers from before it still in the total.
    wordProgress: [{ ...payload.wordProgress![0], lastSeen: later }],
  });
  const second = await read();
  assert.deepEqual([second.kana.map((row: unknown[]) => row[0]), second.words, second.exams, second.sessions], [['h-u'], [], [], []]);
});

test('deleting an account leaves nothing of it in any table', async () => {
  const { db, write } = account();
  await write(everything);
  await write(everything, 'u10');
  db.exec("INSERT INTO user_preferences (user_id) VALUES ('u1'); INSERT INTO user_progress_summary (user_id) VALUES ('u1')");
  db.exec(readFileSync(new URL('../delete-account.sql', import.meta.url), 'utf8').replaceAll('USER_ID', 'u1'));
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all().map(row => row.name as string);
  assert.ok(tables.length >= 15);
  for (const table of tables) {
    for (const row of db.prepare(`SELECT * FROM ${table}`).all()) {
      assert.ok(!Object.values(row).some(value => value === 'u1' || String(value).startsWith('u1:')), `${table} still has the user`);
    }
  }
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM kana_attempts').get()!.n, 2);
});
