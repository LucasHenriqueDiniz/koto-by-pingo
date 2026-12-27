import type { Env } from '../types';
import type { AccountChanges, ResetScope } from '../schemas';
import { corsHeaders, jsonResponse } from '../cors.ts';
import { stableIds } from '../ids.ts';

/**
 * The whole progress of an account, for the devices that share it.
 *
 * The rules for joining two devices are not here: the app has them (`progress.merge.ts`), reads the
 * account, joins, and sends what the account is missing. What this file guarantees is that nobody writes
 * over what they have not read: a write names the revision it was made on, and is refused with a 409 when
 * another one got in first.
 *
 * SQLite builds and reads the JSON, one statement per table: the free plan stops a request at 10 ms of
 * CPU, and a statement per row spends them on a few hundred.
 */

/** More than a device keeps listed (5,000), and under the 2 MB one D1 value can have. */
const MAX_ATTEMPTS = 15_000;
/** What a device keeps. */
const MAX_SESSIONS = 2_000;

/** The user's rows of a table whose ids start with the user's: a range of the primary key, not a scan of everybody's. */
const OWN_IDS = "id > ?1 || ':' AND id < ?1 || ';'";

function attemptsQuery(module: 'kana' | 'kanji' | 'vocab', table: string, columns: string): string {
  return `SELECT json_group_array(json_array(${columns})) AS json FROM (
    SELECT * FROM (
      SELECT * FROM ${table}
      WHERE ${OWN_IDS} AND attempted_at >= COALESCE((SELECT before_at FROM attempt_archives WHERE user_id = ?1 AND module = '${module}'), '')
      ORDER BY attempted_at DESC, id DESC LIMIT ${MAX_ATTEMPTS}
    ) ORDER BY attempted_at, id
  )`;
}

/** What each part of the answer is read with. Every query gives one row with one JSON text. */
const PARTS = {
  resets: `SELECT COALESCE(
      (SELECT json_object('all', reset_at, 'kana', kana_reset_at, 'kanji', kanji_reset_at) FROM account_state WHERE user_id = ?1),
      '{}') AS json`,
  kana: attemptsQuery('kana', 'kana_attempts', 'kana_id, is_correct, attempted_at, skipped, mode, kana_group'),
  kanji: attemptsQuery('kanji', 'kanji_attempts', 'kanji_id, is_correct, attempted_at, skipped, mode, jlpt_level'),
  vocab: attemptsQuery('vocab', 'vocabulary_attempts', 'vocab_id, is_correct, attempted_at'),
  archives: 'SELECT json_group_object(module, json(totals_json)) AS json FROM attempt_archives WHERE user_id = ?1',
  words: `SELECT json_group_array(json_array(word_id, attempts, correct, last_seen, weak_reading, weak_meaning, weak_listening, weak_typing)) AS json
    FROM word_progress WHERE user_id = ?1`,
  exams: `SELECT json_group_array(json_object(
      'examId', exam_id, 'examSlug', exam_slug, 'startedAt', started_at, 'completedAt', completed_at, 'mode', mode,
      'totalQuestions', total_questions, 'correctAnswers', correct_answers,
      'answers', json((SELECT json_group_array(json_array(question_id, selected_option_id, is_correct)) FROM
        (SELECT * FROM exam_answers WHERE attempt_id = exam.id ORDER BY rowid)))
    )) AS json FROM (SELECT * FROM exam_attempts WHERE ${OWN_IDS} ORDER BY started_at) AS exam`,
  sessions: `SELECT json_group_array(json_array(module, started_at, COALESCE(ended_at, started_at), items_count, correct_count)) AS json FROM (
    SELECT * FROM (SELECT * FROM study_sessions WHERE ${OWN_IDS} ORDER BY started_at DESC LIMIT ${MAX_SESSIONS}) ORDER BY started_at)`,
  path: `SELECT json_group_array(json_array(step_id, best_score, completed_at, tested_out, review_box, review_due, review_seen, review_lapses)) AS json
    FROM path_progress WHERE user_id = ?1`,
  cards: 'SELECT json_group_array(json_array(card_id, box, due, seen, lapses)) AS json FROM review_cards WHERE user_id = ?1',
  days: 'SELECT json_group_array(json_array(day, answers)) AS json FROM study_days WHERE user_id = ?1',
} as const;

const REVISION = 'SELECT COALESCE((SELECT revision FROM account_state WHERE user_id = ?1), 0) AS revision';

/** Everything the account has, or only its revision when that is the one the device already read. */
export async function readAccount(env: Env, userId: string, origin: string | null, since: number | null): Promise<Response> {
  const now = new Date().toISOString();
  if (since !== null) {
    const row = await env.DB.prepare(REVISION).bind(userId).first<{ revision: number }>();
    if (row?.revision === since) return jsonResponse({ revision: since, now, unchanged: true }, {}, origin);
  }

  // One batch is one transaction: the parts and the revision are of the same moment.
  const names = Object.keys(PARTS) as (keyof typeof PARTS)[];
  const [revision, ...parts] = await env.DB.batch<{ json: string; revision: number }>(
    [REVISION, ...names.map(name => PARTS[name])].map(sql => env.DB.prepare(sql).bind(userId)),
  );
  // Already JSON: parsing it here to write it again would be the most expensive part of the request.
  const body = names.map((name, i) => `"${name}":${parts[i].results[0].json}`).join(',');
  return new Response(`{"revision":${revision.results[0].revision},"now":"${now}",${body}}`, {
    headers: { ...corsHeaders(origin), 'Content-Type': 'application/json' },
  });
}

/** Stores what a device has and the account did not, all or nothing. 409 when the account is no longer at `baseRevision`. */
export async function writeAccount(env: Env, userId: string, origin: string | null, changes: AccountChanges): Promise<Response> {
  const now = new Date().toISOString();
  const statements: D1PreparedStatement[] = [
    env.DB.prepare('INSERT INTO account_state (user_id, updated_at) VALUES (?1, ?2) ON CONFLICT DO NOTHING').bind(userId, now),
    // No revision is NULL, so at another one this fails and takes the whole transaction with it.
    env.DB.prepare('UPDATE account_state SET revision = CASE WHEN revision = ?2 THEN revision + 1 END, updated_at = ?3 WHERE user_id = ?1').bind(
      userId,
      changes.baseRevision,
      now,
    ),
  ];
  const store = (rows: unknown[] | undefined, sql: string) => {
    if (rows?.length) statements.push(env.DB.prepare(sql).bind(userId, JSON.stringify(rows)));
  };
  const v = (position: number) => `json_extract(value, '$[${position}]')`;

  const kanaId = stableIds(userId);
  store(
    changes.kana?.map(a => [kanaId(a.kanaId, a.timestamp), a.kanaId, Number(a.correct), a.timestamp, a.mode ?? null, a.group ?? null, Number(a.skipped ?? false)]),
    `INSERT INTO kana_attempts (id, user_id, kana_id, input, is_correct, attempted_at, mode, kana_group, skipped)
     SELECT ${v(0)}, ?1, ${v(1)}, '', ${v(2)}, ${v(3)}, ${v(4)}, ${v(5)}, ${v(6)} FROM json_each(?2) WHERE true
     ON CONFLICT(id) DO NOTHING`,
  );
  const kanjiId = stableIds(userId);
  store(
    changes.kanji?.map(a => [kanjiId(a.kanjiId, a.timestamp), a.kanjiId, Number(a.correct), a.timestamp, a.mode ?? null, a.jlptLevel ?? null, Number(a.skipped ?? false)]),
    `INSERT INTO kanji_attempts (id, user_id, kanji_id, is_correct, attempted_at, mode, jlpt_level, skipped)
     SELECT ${v(0)}, ?1, ${v(1)}, ${v(2)}, ${v(3)}, ${v(4)}, ${v(5)}, ${v(6)} FROM json_each(?2) WHERE true
     ON CONFLICT(id) DO NOTHING`,
  );
  const vocabId = stableIds(userId);
  store(
    changes.vocab?.map(a => [vocabId(a.vocabId, a.timestamp), a.vocabId, Number(a.correct), a.timestamp]),
    `INSERT INTO vocabulary_attempts (id, user_id, vocab_id, is_correct, attempted_at)
     SELECT ${v(0)}, ?1, ${v(1)}, ${v(2)}, ${v(3)} FROM json_each(?2) WHERE true
     ON CONFLICT(id) DO NOTHING`,
  );
  store(
    changes.archives?.map(({ module, ...totals }) => [module, totals.before, JSON.stringify(totals)]),
    `INSERT INTO attempt_archives (user_id, module, before_at, totals_json)
     SELECT ?1, ${v(0)}, ${v(1)}, ${v(2)} FROM json_each(?2) WHERE true
     ON CONFLICT(user_id, module) DO UPDATE SET before_at = excluded.before_at, totals_json = excluded.totals_json`,
  );
  store(
    changes.words?.map(w => [w.wordId, w.attempts, w.correct, w.lastSeen, w.weakReasons.reading, w.weakReasons.meaning, w.weakReasons.listening, w.weakReasons.typing]),
    `INSERT INTO word_progress (user_id, word_id, attempts, correct, last_seen, weak_reading, weak_meaning, weak_listening, weak_typing)
     SELECT ?1, ${v(0)}, ${v(1)}, ${v(2)}, ${v(3)}, ${v(4)}, ${v(5)}, ${v(6)}, ${v(7)} FROM json_each(?2) WHERE true
     ON CONFLICT(user_id, word_id) DO UPDATE SET attempts = excluded.attempts, correct = excluded.correct, last_seen = excluded.last_seen,
       weak_reading = excluded.weak_reading, weak_meaning = excluded.weak_meaning, weak_listening = excluded.weak_listening, weak_typing = excluded.weak_typing`,
  );

  const examId = stableIds(userId);
  const exams = changes.exams?.map(exam => ({ ...exam, id: examId(exam.examSlug, exam.startedAt) }));
  store(
    exams?.map(e => [e.id, e.examId, e.examSlug, e.startedAt, e.completedAt ?? now, e.mode ?? null, e.totalQuestions, e.correctAnswers]),
    `INSERT INTO exam_attempts (id, user_id, exam_id, exam_slug, started_at, completed_at, mode, total_questions, correct_answers)
     SELECT ${v(0)}, ?1, ${v(1)}, ${v(2)}, ${v(3)}, ${v(4)}, ${v(5)}, ${v(6)}, ${v(7)} FROM json_each(?2) WHERE true
     ON CONFLICT(id) DO UPDATE SET completed_at = excluded.completed_at, mode = excluded.mode,
       total_questions = excluded.total_questions, correct_answers = excluded.correct_answers`,
  );
  if (exams?.length) {
    statements.push(
      env.DB.prepare('DELETE FROM exam_answers WHERE attempt_id IN (SELECT value FROM json_each(?1))').bind(JSON.stringify(exams.map(e => e.id))),
      env.DB.prepare(
        `INSERT INTO exam_answers (id, attempt_id, question_id, selected_option_id, is_correct)
         SELECT ${v(0)}, ${v(1)}, ${v(2)}, ${v(3)}, ${v(4)} FROM json_each(?1)`,
      ).bind(JSON.stringify(exams.flatMap(e => e.answers.map((a, i) => [`${e.id}:${i}`, e.id, a.questionId, a.selectedOptionId, Number(a.isCorrect)])))),
    );
  }

  const sessionId = stableIds(userId);
  store(
    changes.sessions?.map(s => [sessionId(s.module, s.startedAt), s.module, s.startedAt, s.endedAt, s.itemsCount, s.correctCount]),
    `INSERT INTO study_sessions (id, user_id, module, started_at, ended_at, items_count, correct_count)
     SELECT ${v(0)}, ?1, ${v(1)}, ${v(2)}, ${v(3)}, ${v(4)}, ${v(5)} FROM json_each(?2) WHERE true
     ON CONFLICT(id) DO UPDATE SET ended_at = excluded.ended_at, items_count = excluded.items_count, correct_count = excluded.correct_count`,
  );
  store(
    changes.path?.map(p => [p.stepId, p.bestScore ?? null, p.completedAt ?? null, Number(p.testedOut ?? false), p.review?.box ?? null, p.review?.due ?? null, p.review?.seen ?? 0, p.review?.lapses ?? 0, now]),
    `INSERT INTO path_progress (user_id, step_id, best_score, completed_at, tested_out, review_box, review_due, review_seen, review_lapses, updated_at)
     SELECT ?1, ${v(0)}, ${v(1)}, ${v(2)}, ${v(3)}, ${v(4)}, ${v(5)}, ${v(6)}, ${v(7)}, ${v(8)} FROM json_each(?2) WHERE true
     ON CONFLICT(user_id, step_id) DO UPDATE SET best_score = excluded.best_score, completed_at = excluded.completed_at, tested_out = excluded.tested_out,
       review_box = excluded.review_box, review_due = excluded.review_due, review_seen = excluded.review_seen,
       review_lapses = excluded.review_lapses, updated_at = excluded.updated_at`,
  );
  store(
    changes.cards?.map(c => [c.cardId, c.box, c.due, c.seen, c.lapses]),
    `INSERT INTO review_cards (user_id, card_id, box, due, seen, lapses)
     SELECT ?1, ${v(0)}, ${v(1)}, ${v(2)}, ${v(3)}, ${v(4)} FROM json_each(?2) WHERE true
     ON CONFLICT(user_id, card_id) DO UPDATE SET box = excluded.box, due = excluded.due, seen = excluded.seen, lapses = excluded.lapses`,
  );
  store(
    changes.days?.map(d => [d.day, d.answers]),
    `INSERT INTO study_days (user_id, day, answers) SELECT ?1, ${v(0)}, ${v(1)} FROM json_each(?2) WHERE true
     ON CONFLICT(user_id, day) DO UPDATE SET answers = excluded.answers`,
  );

  try {
    await env.DB.batch(statements);
  } catch (error) {
    if (String(error).includes('account_state.revision')) {
      return jsonResponse({ error: 'O progresso da conta mudou em outro dispositivo' }, { status: 409 }, origin);
    }
    throw error;
  }
  return jsonResponse({ ok: true, revision: changes.baseRevision + 1 }, {}, origin);
}

const RESET_COLUMN: Record<ResetScope, string> = { all: 'reset_at', kana: 'kana_reset_at', kanji: 'kanji_reset_at' };

/**
 * Erases the account's progress, or only one module's, and keeps the date it was asked for: a device that
 * was away finds it and erases its own copy, instead of bringing the old progress back.
 *
 * `age` is how long ago it was asked, in milliseconds: a device with no internet sends it later, and its
 * clock may be wrong, but not the time it measured. All the rows go, whatever their date; what another
 * device recorded after the request is still there, and it sends that again.
 */
export async function resetProgress(env: Env, userId: string, origin: string | null, scope: ResetScope = 'all', age = 0): Promise<Response> {
  const now = Date.now();
  const at = new Date(now - age).toISOString();
  const column = RESET_COLUMN[scope];
  const own = (table: string) => env.DB.prepare(`DELETE FROM ${table} WHERE user_id = ?`).bind(userId);

  const statements =
    scope === 'all'
      ? [
          env.DB.prepare('DELETE FROM exam_answers WHERE attempt_id IN (SELECT id FROM exam_attempts WHERE user_id = ?)').bind(userId),
          ...['exam_attempts', 'kana_attempts', 'kanji_attempts', 'vocabulary_attempts', 'attempt_archives', 'word_progress', 'study_sessions', 'path_progress', 'review_cards', 'study_days'].map(own),
          env.DB.prepare(
            `UPDATE user_progress_summary
             SET total_sessions = 0, kana_total = 0, kana_correct = 0, vocab_total = 0, vocab_correct = 0, exams_completed = 0, last_study_at = NULL, updated_at = ?
             WHERE user_id = ?`,
          ).bind(new Date(now).toISOString(), userId),
        ]
      : [own(`${scope}_attempts`), env.DB.prepare('DELETE FROM attempt_archives WHERE user_id = ? AND module = ?').bind(userId, scope)];

  statements.push(
    env.DB.prepare(
      `INSERT INTO account_state (user_id, revision, ${column}, updated_at) VALUES (?1, 1, ?2, ?3)
       ON CONFLICT(user_id) DO UPDATE SET revision = revision + 1, ${column} = MAX(COALESCE(${column}, ''), excluded.${column}), updated_at = excluded.updated_at`,
    ).bind(userId, at, new Date(now).toISOString()),
    env.DB.prepare(`SELECT ${column} AS at FROM account_state WHERE user_id = ?`).bind(userId),
  );

  const results = await env.DB.batch<{ at: string }>(statements);
  return jsonResponse({ ok: true, resetAt: results[results.length - 1].results[0].at }, {}, origin);
}
