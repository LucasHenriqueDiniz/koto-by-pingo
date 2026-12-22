import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { syncProgress } from './handlers/progress.ts';
import type { Env } from './types.ts';

/** D1 is SQLite: this is the part of it `syncProgress` uses, over the real migrations. */
function database() {
  const db = new DatabaseSync(':memory:');
  const migrations = new URL('../migrations/', import.meta.url);
  for (const file of readdirSync(migrations).sort()) db.exec(readFileSync(new URL(file, migrations), 'utf8'));
  db.exec("INSERT INTO users (id, display_name) VALUES ('u1', 'Test')");
  const DB = {
    prepare: (sql: string) => ({ bind: (...values: (string | number | null)[]) => () => db.prepare(sql).run(...values) }),
    batch: async (statements: (() => void)[]) => statements.forEach(run => run()),
  };
  return { db, env: { DB } as unknown as Env };
}

test('a session sent again while it grew keeps its longest version', async () => {
  const { db, env } = database();
  const send = (itemsCount: number, correctCount: number) =>
    syncProgress(env, 'u1', null, {
      sessions: [{ module: 'kana', startedAt: '2026-12-22T12:00:00.000Z', endedAt: `2026-12-22T12:00:${itemsCount}.000Z`, itemsCount, correctCount }],
    });

  await send(13, 9);
  await send(20, 15);
  await send(13, 9);

  const rows = db.prepare('SELECT ended_at, items_count, correct_count FROM study_sessions').all();
  assert.deepEqual(rows.map(row => ({ ...row })), [{ ended_at: '2026-12-22T12:00:20.000Z', items_count: 20, correct_count: 15 }]);
});
