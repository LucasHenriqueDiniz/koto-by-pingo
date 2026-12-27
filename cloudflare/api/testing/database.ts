import { readFileSync, readdirSync } from 'node:fs';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import type { Env } from '../types.ts';

/**
 * D1 for tests: it is SQLite, so this is SQLite over the real migrations, with the part of D1's interface the
 * handlers use. Like D1's, a batch is one transaction. The app's tests use it too, for two devices on one account.
 */
export function testDatabase(migrationsFolder: string) {
  const db = new DatabaseSync(':memory:');
  for (const file of readdirSync(migrationsFolder).sort()) db.exec(readFileSync(`${migrationsFolder}/${file}`, 'utf8'));

  const statement = (sql: string, values: SQLInputValue[]) => {
    const all = () => ({ results: db.prepare(sql).all(...values).map(row => ({ ...row })) });
    return { bind: (...bound: SQLInputValue[]) => statement(sql, bound), all: async () => all(), run: async () => all(), first: async () => all().results[0] ?? null, now: all };
  };
  const DB = {
    prepare: (sql: string) => statement(sql, []),
    batch: async (statements: { now: () => unknown }[]) => {
      db.exec('BEGIN');
      try {
        const results = statements.map(s => s.now());
        db.exec('COMMIT');
        return results;
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    },
  };
  return { db, env: { DB } as unknown as Env };
}
