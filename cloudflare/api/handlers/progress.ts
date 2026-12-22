import type { Env } from '../types';
import type { SyncPayload } from '../schemas';
import { jsonResponse } from '../cors.ts';
import { generateId } from '../id.ts';

export async function getProgress(env: Env, userId: string, origin: string | null): Promise<Response> {
  const [summary, wordProgress, kanaAttempts, exams, sessions] = await Promise.all([
    env.DB.prepare('SELECT * FROM user_progress_summary WHERE user_id = ?').bind(userId).first(),
    env.DB.prepare('SELECT * FROM word_progress WHERE user_id = ?').bind(userId).all(),
    env.DB.prepare('SELECT kana_id, is_correct, attempted_at, mode, kana_group, skipped FROM kana_attempts WHERE user_id = ? ORDER BY attempted_at DESC LIMIT 200')
      .bind(userId)
      .all(),
    env.DB.prepare('SELECT id, exam_id, exam_slug, started_at, completed_at, total_questions, correct_answers FROM exam_attempts WHERE user_id = ? ORDER BY started_at DESC')
      .bind(userId)
      .all(),
    env.DB.prepare('SELECT id, module, started_at, ended_at, items_count, correct_count FROM study_sessions WHERE user_id = ? ORDER BY started_at DESC LIMIT 100')
      .bind(userId)
      .all(),
  ]);

  return jsonResponse(
    {
      summary: summary ?? null,
      wordProgress: wordProgress.results,
      kanaAttempts: kanaAttempts.results,
      exams: exams.results,
      sessions: sessions.results,
    },
    {},
    origin,
  );
}

export async function resetProgress(env: Env, userId: string, origin: string | null): Promise<Response> {
  const now = new Date().toISOString();

  await env.DB.batch([
    env.DB.prepare('DELETE FROM kana_attempts WHERE user_id = ?').bind(userId),
    env.DB.prepare('DELETE FROM vocabulary_attempts WHERE user_id = ?').bind(userId),
    env.DB.prepare('DELETE FROM word_progress WHERE user_id = ?').bind(userId),
    env.DB.prepare('DELETE FROM exam_answers WHERE attempt_id IN (SELECT id FROM exam_attempts WHERE user_id = ?)').bind(userId),
    env.DB.prepare('DELETE FROM exam_attempts WHERE user_id = ?').bind(userId),
    env.DB.prepare('DELETE FROM study_sessions WHERE user_id = ?').bind(userId),
    env.DB.prepare(
      `UPDATE user_progress_summary
       SET total_sessions = 0, kana_total = 0, kana_correct = 0, vocab_total = 0, vocab_correct = 0, exams_completed = 0, last_study_at = NULL, updated_at = ?
       WHERE user_id = ?`,
    ).bind(now, userId),
  ]);

  return jsonResponse({ ok: true }, {}, origin);
}

/**
 * Row ids that come out the same every time the same history is sent.
 *
 * The client sends everything it has, and sends it again when the first answer got lost, so the
 * ids cannot be random: each record would be stored a second time. A record is the user plus what
 * identifies it, plus its position among the records that share that key, because the word builder
 * records one kana twice in the same millisecond for a word like "ちち".
 */
function stableIds(userId: string): (...key: string[]) => string {
  const seen = new Map<string, number>();
  return (...key) => {
    const base = [userId, ...key].join(':');
    const position = seen.get(base) ?? 0;
    seen.set(base, position + 1);
    return `${base}:${position}`;
  };
}

/**
 * Stores a client's history. Safe to repeat: a record that is already stored stays as it is, except that
 * a session or a word's totals may grow, and the summary is counted from the stored rows, in the same
 * transaction that adds them.
 */
export async function syncProgress(env: Env, userId: string, origin: string | null, body: SyncPayload): Promise<Response> {
  const now = new Date().toISOString();
  const statements: D1PreparedStatement[] = [];

  const kana = body.kana ?? [];
  const kanaRowId = stableIds(userId);
  for (const attempt of kana) {
    // Without a timestamp there is nothing to recognise the attempt by. The app always sends one.
    const id = attempt.timestamp ? kanaRowId(attempt.kanaId, attempt.timestamp) : generateId();
    statements.push(
      env.DB.prepare(
        `INSERT INTO kana_attempts (id, user_id, session_id, kana_id, input, is_correct, attempted_at, mode, kana_group, skipped)
         VALUES (?, ?, NULL, ?, '', ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO NOTHING`,
      ).bind(id, userId, attempt.kanaId, attempt.correct ? 1 : 0, attempt.timestamp ?? now, attempt.mode ?? null, attempt.group ?? null, attempt.skipped ? 1 : 0),
    );
  }

  // These are totals, not events, so two devices cannot be added up. The longer history wins;
  // otherwise a device that has just started would erase the other one's.
  const wordProgress = body.wordProgress ?? [];
  for (const word of wordProgress) {
    statements.push(
      env.DB.prepare(
        `INSERT INTO word_progress (user_id, word_id, attempts, correct, last_seen, weak_reading, weak_meaning, weak_listening, weak_typing)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(user_id, word_id) DO UPDATE SET
           attempts = excluded.attempts,
           correct = excluded.correct,
           last_seen = excluded.last_seen,
           weak_reading = excluded.weak_reading,
           weak_meaning = excluded.weak_meaning,
           weak_listening = excluded.weak_listening,
           weak_typing = excluded.weak_typing
         WHERE excluded.attempts >= word_progress.attempts`,
      ).bind(
        userId,
        word.wordId,
        word.attempts,
        word.correct,
        word.lastSeen,
        word.weakReasons.reading,
        word.weakReasons.meaning,
        word.weakReasons.listening,
        word.weakReasons.typing,
      ),
    );
  }

  const exams = body.exams ?? [];
  const examRowId = stableIds(userId);
  for (const exam of exams) {
    const attemptId = examRowId(exam.examSlug, exam.startedAt);
    statements.push(
      env.DB.prepare(
        `INSERT INTO exam_attempts (id, user_id, exam_id, exam_slug, started_at, completed_at, total_questions, correct_answers)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO NOTHING`,
      ).bind(attemptId, userId, exam.examId, exam.examSlug, exam.startedAt, exam.completedAt ?? now, exam.totalQuestions, exam.correctAnswers),
    );

    exam.answers.forEach((answer, position) => {
      statements.push(
        env.DB.prepare(
          `INSERT INTO exam_answers (id, attempt_id, question_id, selected_option_id, is_correct) VALUES (?, ?, ?, ?, ?)
           ON CONFLICT(id) DO NOTHING`,
        ).bind(`${attemptId}:${position}`, attemptId, answer.questionId, answer.selectedOptionId, answer.isCorrect ? 1 : 0),
      );
    });
  }

  const sessions = body.sessions ?? [];
  const sessionRowId = stableIds(userId);
  for (const session of sessions) {
    statements.push(
      env.DB.prepare(
        // A drill can be sent while it is still running; the longer version of the same session wins.
        `INSERT INTO study_sessions (id, user_id, module, started_at, ended_at, items_count, correct_count) VALUES (?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(id) DO UPDATE SET
           ended_at = excluded.ended_at,
           items_count = excluded.items_count,
           correct_count = excluded.correct_count
         WHERE excluded.items_count > study_sessions.items_count`,
      ).bind(
        sessionRowId(session.module, session.startedAt),
        userId,
        session.module,
        session.startedAt,
        session.endedAt,
        session.itemsCount,
        session.correctCount,
      ),
    );
  }

  statements.push(
    env.DB.prepare(
      `UPDATE user_progress_summary
       SET total_sessions = (SELECT COUNT(*) FROM study_sessions WHERE user_id = ?1),
           kana_total = (SELECT COUNT(*) FROM kana_attempts WHERE user_id = ?1 AND skipped = 0),
           kana_correct = (SELECT COUNT(*) FROM kana_attempts WHERE user_id = ?1 AND skipped = 0 AND is_correct = 1),
           vocab_total = (SELECT COALESCE(SUM(attempts), 0) FROM word_progress WHERE user_id = ?1),
           vocab_correct = (SELECT COALESCE(SUM(correct), 0) FROM word_progress WHERE user_id = ?1),
           exams_completed = (SELECT COUNT(*) FROM exam_attempts WHERE user_id = ?1),
           last_study_at = ?2,
           updated_at = ?2
       WHERE user_id = ?1`,
    ).bind(userId, now),
  );

  await env.DB.batch(statements);

  return jsonResponse(
    { ok: true, synced: { kana: kana.length, words: wordProgress.length, exams: exams.length, sessions: sessions.length } },
    {},
    origin,
  );
}
