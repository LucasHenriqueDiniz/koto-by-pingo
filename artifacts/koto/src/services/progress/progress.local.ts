import { storageGet, storageSet } from '../../utils/storage';
import { generateId } from '../../utils/scoring';
import { dateKey } from '../review/leitner';
import { countAnswered, tallyItems, type ItemTally } from './history';
import {
  KANA_LOG,
  KANJI_LOG,
  KEYS,
  VOCAB_LOG,
  addAttempt,
  ensureStudyDays,
  eraseProgress,
  getLog,
  getSessions,
  getStudyDays,
  keepingStudyDays,
  recordStudy,
  saveProgress,
  saveSessions,
} from './progress.storage';
import { vocabulary } from '../../data/vocabulary';
import { allKana, KANA_GROUPS } from '../../data/kana';
import { kanji, KANJI_LEVELS } from '../../data/kanji';
import type {
  KanaProgress,
  VocabProgress,
  WordProgressRecord,
  ExamAttemptRecord,
  StudySessionRecord,
  KanaGroupStats,
  KanaCharacterStats,
  KanjiProgress,
  KanjiLevelStats,
  KanjiCharacterStats,
} from './progress.types';
import type { WordAttemptInput, WeakReason } from '../../types/vocabulary';
import type { KanaGroup, KanaTrainingMode } from '../../types/kana';
import type { KanjiJlptLevel, KanjiTrainingMode } from '../../types/kanji';
import type { PathOutlineStep, PathStepRecord } from '../../types/path';
import { PASS_SCORE } from '../../data/path/score';
import { PATH_OUTLINE } from '../../data/path/outline';

export { getSessions };

/** Answers and skips of a whole history, and how many were right. */
function totalsOf(tally: Record<string, ItemTally>): { answered: number; skipped: number; correct: number } {
  const totals = { answered: 0, skipped: 0, correct: 0 };
  for (const item of Object.values(tally)) {
    totals.answered += item.attempts;
    totals.skipped += item.skipped;
    totals.correct += item.correct;
  }
  return totals;
}

/** Right answers over answers given, 0–100. */
function accuracyOf(tally: Record<string, ItemTally>): number {
  const { answered, correct } = totalsOf(tally);
  return answered === 0 ? 0 : Math.round((correct / answered) * 100);
}

/** item id → { attempts, correct }, without the items that were only skipped. */
function statsMapOf(tally: Record<string, ItemTally>): Record<string, { attempts: number; correct: number }> {
  const map: Record<string, { attempts: number; correct: number }> = {};
  for (const [id, { attempts, correct }] of Object.entries(tally)) {
    if (attempts > 0) map[id] = { attempts, correct };
  }
  return map;
}

/** item id → times skipped. */
function skipMapOf(tally: Record<string, ItemTally>): Record<string, number> {
  const map: Record<string, number> = {};
  for (const [id, { skipped }] of Object.entries(tally)) {
    if (skipped > 0) map[id] = skipped;
  }
  return map;
}

// ---------- KANA ----------
export function getKanaProgress(): KanaProgress {
  return getLog(KANA_LOG);
}

function kanaTally(): Record<string, ItemTally> {
  return tallyItems(getKanaProgress(), KANA_LOG.idOf);
}

export function recordKanaAttempt(
  kanaId: string,
  correct: boolean,
  opts?: { mode?: KanaTrainingMode; skipped?: boolean; group?: KanaGroup },
): void {
  addAttempt(KANA_LOG, {
    kanaId,
    correct,
    timestamp: new Date().toISOString(),
    ...(opts?.skipped ? { skipped: true } : {}),
    ...(opts?.mode ? { mode: opts.mode } : {}),
    ...(opts?.group ? { group: opts.group } : {}),
  });
}

export function getKanaMistakes(): Record<string, number> {
  const mistakes: Record<string, number> = {};
  for (const [kanaId, { attempts, correct }] of Object.entries(kanaTally())) {
    if (attempts > correct) mistakes[kanaId] = attempts - correct;
  }
  return mistakes;
}

export function getKanaAccuracy(): number {
  return accuracyOf(kanaTally());
}

/** Per-kana stats map: kanaId → { attempts, correct } (skipped attempts do not count). */
export function getKanaStatsMap(): Record<string, { attempts: number; correct: number }> {
  return statsMapOf(kanaTally());
}

/** Per-kana skip count: kanaId → number of times skipped. */
export function getKanaSkipMap(): Record<string, number> {
  return skipMapOf(kanaTally());
}

/** Detailed stats for one character (attempts, correct, wrong, skips, accuracy). */
export function getKanaCharacterStats(kanaId: string): KanaCharacterStats {
  const stats = getKanaStatsMap()[kanaId];
  const attempts = stats?.attempts ?? 0;
  const correct = stats?.correct ?? 0;
  return {
    kanaId,
    attempts,
    correct,
    errors: attempts - correct,
    skipped: getKanaSkipMap()[kanaId] ?? 0,
    accuracy: attempts > 0 ? Math.round((correct / attempts) * 100) : 0,
  };
}

/** Accuracy aggregated by group (basic/dakuten/handakuten/yoon). */
export function getKanaGroupStats(): KanaGroupStats[] {
  const statsMap = getKanaStatsMap();
  const groupOf = new Map(allKana.map(k => [k.id, k.group]));

  const totals: Record<KanaGroup, { attempts: number; correct: number }> = {
    basic: { attempts: 0, correct: 0 },
    dakuten: { attempts: 0, correct: 0 },
    handakuten: { attempts: 0, correct: 0 },
    yoon: { attempts: 0, correct: 0 },
  };

  for (const [kanaId, s] of Object.entries(statsMap)) {
    const group = groupOf.get(kanaId);
    if (!group) continue;
    totals[group].attempts += s.attempts;
    totals[group].correct += s.correct;
  }

  return KANA_GROUPS.map(group => ({
    group,
    attempts: totals[group].attempts,
    correct: totals[group].correct,
    accuracy: totals[group].attempts > 0 ? Math.round((totals[group].correct / totals[group].attempts) * 100) : 0,
  }));
}

/** Resets kana progress only (keeps vocabulary, mock exams and sessions). */
export function resetKanaProgress(): void {
  saveProgress(KEYS.KANA, { attempts: [], lastUpdated: new Date().toISOString() });
}

export function getWeakKana(ids: string[], limit = 50): string[] {
  const map = getKanaStatsMap();
  return ids
    .filter(id => {
      const s = map[id];
      return s && s.attempts >= 3 && (s.correct / s.attempts) < 0.6;
    })
    .sort((a, b) => {
      const sa = map[a], sb = map[b];
      return (sa.correct / sa.attempts) - (sb.correct / sb.attempts);
    })
    .slice(0, limit);
}

export function getMasteredKana(ids: string[]): string[] {
  const map = getKanaStatsMap();
  return ids.filter(id => {
    const s = map[id];
    return s && s.attempts >= 5 && (s.correct / s.attempts) >= 0.85;
  });
}

export function getNeverSeenKana(ids: string[]): string[] {
  const map = getKanaStatsMap();
  return ids.filter(id => !map[id]);
}

export function getKanaFilterStats(ids: string[]) {
  return {
    total: ids.length,
    neverSeen: getNeverSeenKana(ids).length,
    weak: getWeakKana(ids).length,
    mastered: getMasteredKana(ids).length,
  };
}

/** Classification stats across all kana (hiragana + katakana). */
export function getKanaStats() {
  const ids = allKana.map(k => k.id);
  const stats = getKanaFilterStats(ids);
  return {
    total: stats.total,
    seen: stats.total - stats.neverSeen,
    neverSeen: stats.neverSeen,
    mastered: stats.mastered,
    weak: stats.weak,
  };
}

// ---------- KANJI ----------
export function getKanjiProgress(): KanjiProgress {
  return getLog(KANJI_LOG);
}

function kanjiTally(): Record<string, ItemTally> {
  return tallyItems(getKanjiProgress(), KANJI_LOG.idOf);
}

export function recordKanjiAttempt(
  kanjiId: string,
  correct: boolean,
  opts?: { mode?: KanjiTrainingMode; skipped?: boolean; jlptLevel?: KanjiJlptLevel },
): void {
  addAttempt(KANJI_LOG, {
    kanjiId,
    correct,
    timestamp: new Date().toISOString(),
    ...(opts?.skipped ? { skipped: true } : {}),
    ...(opts?.mode ? { mode: opts.mode } : {}),
    ...(opts?.jlptLevel ? { jlptLevel: opts.jlptLevel } : {}),
  });
}

/** Per-kanji stats map: kanjiId → { attempts, correct } (skipped attempts do not count). */
export function getKanjiStatsMap(): Record<string, { attempts: number; correct: number }> {
  return statsMapOf(kanjiTally());
}

/** Per-kanji skip count: kanjiId → number of times skipped. */
export function getKanjiSkipMap(): Record<string, number> {
  return skipMapOf(kanjiTally());
}

/** Detailed stats for one kanji (attempts, correct, wrong, skips, accuracy). */
export function getKanjiCharacterStats(kanjiId: string): KanjiCharacterStats {
  const stats = getKanjiStatsMap()[kanjiId];
  const attempts = stats?.attempts ?? 0;
  const correct = stats?.correct ?? 0;
  return {
    kanjiId,
    attempts,
    correct,
    errors: attempts - correct,
    skipped: getKanjiSkipMap()[kanjiId] ?? 0,
    accuracy: attempts > 0 ? Math.round((correct / attempts) * 100) : 0,
  };
}

/** Accuracy aggregated by JLPT level. */
export function getKanjiLevelStats(): KanjiLevelStats[] {
  const statsMap = getKanjiStatsMap();
  const levelOf = new Map(kanji.map(k => [k.id, k.jlptLevel]));

  const totals: Record<KanjiJlptLevel, { attempts: number; correct: number }> = {
    N5: { attempts: 0, correct: 0 },
    N4: { attempts: 0, correct: 0 },
    N3: { attempts: 0, correct: 0 },
    N2: { attempts: 0, correct: 0 },
    N1: { attempts: 0, correct: 0 },
  };

  for (const [kanjiId, s] of Object.entries(statsMap)) {
    const level = levelOf.get(kanjiId);
    if (!level) continue;
    totals[level].attempts += s.attempts;
    totals[level].correct += s.correct;
  }

  return KANJI_LEVELS.map(level => ({
    level,
    attempts: totals[level].attempts,
    correct: totals[level].correct,
    accuracy: totals[level].attempts > 0 ? Math.round((totals[level].correct / totals[level].attempts) * 100) : 0,
  }));
}

/** Resets kanji progress only (keeps kana, vocabulary, mock exams and sessions). */
export function resetKanjiProgress(): void {
  keepingStudyDays(() => saveProgress(KEYS.KANJI, { attempts: [], lastUpdated: new Date().toISOString() }));
}

export function getWeakKanji(ids: string[], limit = 50): string[] {
  const map = getKanjiStatsMap();
  return ids
    .filter(id => {
      const s = map[id];
      return s && s.attempts >= 3 && (s.correct / s.attempts) < 0.6;
    })
    .sort((a, b) => {
      const sa = map[a], sb = map[b];
      return (sa.correct / sa.attempts) - (sb.correct / sb.attempts);
    })
    .slice(0, limit);
}

export function getMasteredKanji(ids: string[]): string[] {
  const map = getKanjiStatsMap();
  return ids.filter(id => {
    const s = map[id];
    return s && s.attempts >= 5 && (s.correct / s.attempts) >= 0.85;
  });
}

export function getNeverSeenKanji(ids: string[]): string[] {
  const map = getKanjiStatsMap();
  return ids.filter(id => !map[id]);
}

export function getKanjiFilterStats(ids: string[]) {
  return {
    total: ids.length,
    neverSeen: getNeverSeenKanji(ids).length,
    weak: getWeakKanji(ids).length,
    mastered: getMasteredKanji(ids).length,
  };
}

/** Classification stats across all seeded kanji. */
export function getKanjiStats() {
  const ids = kanji.map(k => k.id);
  const stats = getKanjiFilterStats(ids);
  return {
    total: stats.total,
    seen: stats.total - stats.neverSeen,
    neverSeen: stats.neverSeen,
    mastered: stats.mastered,
    weak: stats.weak,
  };
}

export function getKanjiAccuracy(): number {
  return accuracyOf(kanjiTally());
}

// ---------- LEGACY VOCAB (aggregate) ----------
export function getVocabProgress(): VocabProgress {
  return getLog(VOCAB_LOG);
}

function vocabTally(): Record<string, ItemTally> {
  return tallyItems(getVocabProgress(), VOCAB_LOG.idOf);
}

export function getVocabAccuracy(): number {
  return accuracyOf(vocabTally());
}

// ---------- WORD-LEVEL PROGRESS ----------
export function getWordProgressMap(): Record<string, WordProgressRecord> {
  return storageGet<Record<string, WordProgressRecord>>(KEYS.WORD_PROGRESS) ?? {};
}

export function recordWordAttempt(input: WordAttemptInput): void {
  const map = getWordProgressMap();
  const now = new Date().toISOString();

  if (!map[input.wordId]) {
    map[input.wordId] = {
      wordId: input.wordId,
      attempts: 0,
      correct: 0,
      lastSeen: now,
      weakReasons: { reading: 0, meaning: 0, listening: 0, typing: 0 },
    };
  }

  map[input.wordId].attempts += 1;
  map[input.wordId].lastSeen = now;
  if (input.correct) {
    map[input.wordId].correct += 1;
  } else if (input.weakReason) {
    map[input.wordId].weakReasons[input.weakReason] += 1;
  }

  saveProgress(KEYS.WORD_PROGRESS, map);

  // Also update legacy aggregate progress
  addAttempt(VOCAB_LOG, { vocabId: input.wordId, correct: input.correct, timestamp: now });
}

export function recordVocabAttempt(vocabId: string, correct: boolean): void {
  recordWordAttempt({ wordId: vocabId, correct, mode: 'flashcards' });
}

export function getWordProgress(): WordProgressRecord[] {
  return Object.values(getWordProgressMap());
}

export function getWeakWords(limit = 10): string[] {
  const map = getWordProgressMap();
  return Object.values(map)
    .filter(w => w.attempts >= 3 && (w.correct / w.attempts) < 0.6)
    .sort((a, b) => (a.correct / a.attempts) - (b.correct / b.attempts))
    .slice(0, limit)
    .map(w => w.wordId);
}

export function getMasteredWords(): string[] {
  const map = getWordProgressMap();
  return Object.values(map)
    .filter(w => w.attempts >= 5 && (w.correct / w.attempts) >= 0.85)
    .map(w => w.wordId);
}

export function getNeverSeenWords(): string[] {
  const map = getWordProgressMap();
  return vocabulary.map(w => w.id).filter(id => !map[id]);
}

export function getVocabStats() {
  const map = getWordProgressMap();
  const all = vocabulary.map(w => w.id);
  const neverSeen = getNeverSeenWords();
  const mastered = getMasteredWords();
  const weak = getWeakWords(100);
  const seen = all.filter(id => !!map[id]);

  const weakReasonTotals = { reading: 0, meaning: 0, listening: 0, typing: 0 };
  for (const rec of Object.values(map)) {
    weakReasonTotals.reading += rec.weakReasons.reading;
    weakReasonTotals.meaning += rec.weakReasons.meaning;
    weakReasonTotals.listening += rec.weakReasons.listening;
    weakReasonTotals.typing += rec.weakReasons.typing;
  }

  return {
    total: all.length,
    seen: seen.length,
    neverSeen: neverSeen.length,
    mastered: mastered.length,
    weak: weak.length,
    weakReasonTotals,
  };
}

// ---------- EXAMS ----------
export function getExamAttempts(): ExamAttemptRecord[] {
  return storageGet<ExamAttemptRecord[]>(KEYS.EXAMS) ?? [];
}

/**
 * Says whether it was stored. An exam open in two tabs can be finished in both: it stays one attempt, the
 * one with more answers.
 */
export function saveExamAttempt(attempt: ExamAttemptRecord): boolean {
  const attempts = getExamAttempts();
  const at = attempts.findIndex(a => a.id === attempt.id);
  if (at === -1) attempts.push(attempt);
  else if (countAnswered(attempt) > countAnswered(attempts[at])) attempts[at] = attempt;
  return saveProgress(KEYS.EXAMS, attempts);
}

// ---------- SESSIONS ----------
/**
 * Stores a session, or updates it: a drill saves its running session on every answer, so closing the
 * tab loses nothing. The module and the start say which session it is.
 */
export function saveSession(session: Omit<StudySessionRecord, 'id'>): void {
  const sessions = getSessions();
  const at = sessions.findIndex(s => s.module === session.module && s.startedAt === session.startedAt);
  if (at === -1) sessions.push({ ...session, id: generateId() });
  else sessions[at] = { ...session, id: sessions[at].id };
  saveSessions(sessions);
}

// ---------- SUMMARY ----------
export function getProgressSummary() {
  const kana = totalsOf(kanaTally());
  const kanjiTotals = totalsOf(kanjiTally());
  const vocab = totalsOf(vocabTally());
  const exams = getExamAttempts();
  const sessions = getSessions();
  const vocabStats = getVocabStats();
  const kanaStats = getKanaStats();
  const kanjiStats = getKanjiStats();

  const kanaTotal = kana.answered + kana.skipped;
  const kanaCorrect = kana.correct;
  const kanjiTotal = kanjiTotals.answered + kanjiTotals.skipped;
  const kanjiCorrect = kanjiTotals.correct;
  const vocabTotal = vocab.answered + vocab.skipped;
  const vocabCorrect = vocab.correct;
  const totalAttempts = kanaTotal + kanjiTotal + vocabTotal;
  const totalCorrect = kanaCorrect + kanjiCorrect + vocabCorrect;

  const mistakes = getKanaMistakes();
  const topMistakes = Object.entries(mistakes)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([kanaId, count]) => ({ kanaId, count }));

  return {
    kanaTotal,
    kanaCorrect,
    kanaAccuracy: getKanaAccuracy(),
    kanjiTotal,
    kanjiCorrect,
    kanjiAccuracy: getKanjiAccuracy(),
    vocabTotal,
    vocabCorrect,
    vocabAccuracy: getVocabAccuracy(),
    totalAttempts,
    totalCorrect,
    overallAccuracy: totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0,
    examsCompleted: exams.length,
    sessionsCount: sessions.length,
    /** Whether there is any practice to show: a drill, a lesson's quiz, a JLPT list or a mock exam. */
    hasStudied: totalAttempts > 0 || exams.length > 0 || Object.keys(getStudyDays()).length > 0,
    topMistakes,
    vocabStats,
    kanaStats,
    kanjiStats,
  };
}

// ---------- ACTIVITY (real data: every kind of practice, from getStudyDays) ----------
export interface DailyActivity {
  /** Local date (YYYY-MM-DD) of the day. */
  date: string;
  /** Day of the week, 0 = Sunday to 6 = Saturday (`Date.getDay()`); the interface names it. */
  weekday: number;
  /** Answers recorded on that day, over every kind of practice. */
  count: number;
  /** Whether this day is today. */
  isToday: boolean;
}

/** Activity for the last 7 days (today included), by local date. It does not depend on gamification. */
export function getWeeklyActivity(): DailyActivity[] {
  const counts = getStudyDays();
  const today = new Date();
  const days: DailyActivity[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = dateKey(d);
    days.push({
      date: key,
      weekday: d.getDay(),
      count: counts[key] ?? 0,
      isToday: i === 0,
    });
  }
  return days;
}

export interface StudyStreak {
  days: number;
  /** Whether today is one of them already. */
  today: boolean;
}

/**
 * Days in a row with some practice, whatever its kind, counting back from today; a day not studied
 * yet today does not break it, so it counts from yesterday then. Real data, like the weekly activity:
 * it does not depend on gamification.
 */
export function getStreak(): StudyStreak {
  const studied = getStudyDays();
  const day = new Date();
  const today = Boolean(studied[dateKey(day)]);
  if (!today) day.setDate(day.getDate() - 1);
  let days = 0;
  while (studied[dateKey(day)]) {
    days += 1;
    day.setDate(day.getDate() - 1);
  }
  return { days, today };
}

export function getStudyStreak(): number {
  return getStreak().days;
}

export interface HeatmapDay {
  date: string;
  count: number;
  isToday: boolean;
}

/** Activity calendar for the last N weeks (Mon–Sun), by local date. It does not depend on gamification. */
export function getActivityHeatmap(weeks = 10): HeatmapDay[][] {
  const counts = getStudyDays();
  const today = new Date();
  const todayKey = dateKey(today);
  // Monday of the current week.
  const mondayOffset = (today.getDay() + 6) % 7;
  const currentMonday = new Date(today);
  currentMonday.setDate(today.getDate() - mondayOffset);

  const result: HeatmapDay[][] = [];
  for (let w = weeks - 1; w >= 0; w--) {
    const weekStart = new Date(currentMonday);
    weekStart.setDate(currentMonday.getDate() - w * 7);
    const week: HeatmapDay[] = [];
    for (let d = 0; d < 7; d++) {
      const day = new Date(weekStart);
      day.setDate(weekStart.getDate() + d);
      const key = dateKey(day);
      week.push({ date: key, count: counts[key] ?? 0, isToday: key === todayKey });
    }
    result.push(week);
  }
  return result;
}

// ---------- TRACING (placeholder, see docs/TODO_TRACING.md) ----------
export function getTracingPracticeMap(): Record<string, number> {
  return storageGet<Record<string, number>>(KEYS.TRACING) ?? {};
}

export function recordTracingPractice(kanaId: string): void {
  const map = getTracingPracticeMap();
  map[kanaId] = (map[kanaId] ?? 0) + 1;
  saveProgress(KEYS.TRACING, map);
}

// ---------- LEARNING PATH ----------
/** Per-step record of the path at /trilha: best quiz score, first completion, tested out. */
export function getPathProgress(): Record<string, PathStepRecord> {
  return storageGet<Record<string, PathStepRecord>>(KEYS.PATH) ?? {};
}

/** Saves a finished lesson quiz: its score (0–100), keeping the best and dating the first pass, and its questions in today's study. */
export function recordPathQuiz(stepId: string, score: number, questions: number): PathStepRecord {
  // Before the first pass is dated: the first study days are filled from those dates.
  ensureStudyDays();
  const progress = getPathProgress();
  const previous = progress[stepId] ?? {};
  const record: PathStepRecord = {
    ...previous,
    bestScore: Math.max(previous.bestScore ?? 0, score),
  };
  if (!record.completedAt && score >= PASS_SCORE) record.completedAt = new Date().toISOString();
  progress[stepId] = record;
  if (saveProgress(KEYS.PATH, progress)) recordStudy(questions);
  return record;
}

/** The placement test's result: these steps count as done without being taken. Other fields are kept. */
export function markPathTestedOut(stepIds: string[]): void {
  if (stepIds.length === 0) return;
  const progress = getPathProgress();
  for (const id of stepIds) progress[id] = { ...progress[id], testedOut: true };
  saveProgress(KEYS.PATH, progress);
}

export interface PathStepStatus {
  done: boolean;
  /** Kana steps: how many of the step's kana are mastered. Lesson steps: 0. */
  mastered: number;
  /** Kana steps: how many kana the step has. Lesson steps: 0. */
  total: number;
  bestScore?: number;
  testedOut: boolean;
  /** Something of it was answered, done or not: a kana of the step, or its quiz. */
  started: boolean;
  /** It entered the path behind the learner, who is not called back to it: a place already complete stays complete. */
  addedBehind: boolean;
}

/**
 * The state of each step, keyed by step id. A kana step is done when every kana is mastered (the module-wide
 * criterion: ≥ 5 attempts, ≥ 85%); a lesson step when its best quiz score reaches PASS_SCORE. A step the placement
 * test marked as tested out is done either way. Reads storage once for the whole list, which comes in the path's order.
 */
export function getPathStepStatuses(steps: PathOutlineStep[]): Record<string, PathStepStatus> {
  const records = getPathProgress();
  const kanaStats = getKanaStatsMap();
  const isMastered = (id: string) => {
    const s = kanaStats[id];
    return !!s && s.attempts >= 5 && s.correct / s.attempts >= 0.85;
  };
  const statuses: Record<string, PathStepStatus> = {};
  for (const step of steps) {
    const record = records[step.id] ?? {};
    const testedOut = record.testedOut === true;
    if (step.kind === 'kana') {
      const kanaIds = step.kanaIds ?? [];
      const mastered = kanaIds.filter(isMastered).length;
      const total = kanaIds.length;
      statuses[step.id] = { addedBehind: false, done: testedOut || mastered === total, mastered, total, testedOut, started: kanaIds.some(id => (kanaStats[id]?.attempts ?? 0) > 0) };
    } else {
      const bestScore = record.bestScore;
      statuses[step.id] = { addedBehind: false, done: testedOut || (bestScore ?? 0) >= PASS_SCORE, mastered: 0, total: 0, bestScore, testedOut, started: bestScore !== undefined };
    }
  }
  // Behind the learner: a later step, or all that its place had, was passed before the day this one entered the path, or
  // marked by a placement test that did not know it.
  steps.forEach((step, i) => {
    const { added } = step;
    if (!added || statuses[step.id].done) return;
    const passedBefore = ({ id }: PathOutlineStep) => {
      const { testedOut, completedAt } = records[id] ?? {};
      return testedOut === true || (completedAt !== undefined && completedAt < added);
    };
    const before = PATH_OUTLINE.find(level => level.steps.some(({ id }) => id === step.id))?.steps.filter(other => !other.added || other.added < added);
    statuses[step.id].addedBehind = steps.slice(i + 1).some(passedBefore) || (!!before?.length && before.every(passedBefore));
  });
  return statuses;
}

/** The index of the step to go on with: the first one left halfway, else the first not done, and what was added behind the learner last. -1 at the end of the path. */
export function nextStepIndex(steps: PathOutlineStep[], statuses: Record<string, PathStepStatus>): number {
  const halfway = steps.findIndex(step => statuses[step.id]?.started && !statuses[step.id].done && !statuses[step.id].addedBehind);
  if (halfway >= 0) return halfway;
  const ahead = steps.findIndex(step => !statuses[step.id]?.done && !statuses[step.id]?.addedBehind);
  return ahead >= 0 ? ahead : steps.findIndex(step => !statuses[step.id]?.done);
}

/** Whether anything was studied in this browser: the front door then opens on what to continue, not on the invitation. */
export function hasStudied(): boolean {
  return Object.keys(getStudyDays()).length > 0 || Object.keys(getPathProgress()).length > 0;
}

// ---------- RESET ----------
export function resetAllProgress(): void {
  eraseProgress();
}

// ---------- REMOTE SYNC ----------
/**
 * Whether this browser already sent a copy of the progress to this user's account (D1). Until December 2026 the
 * key held `true`, with no word on whose account it was: that counts as not sent, and sending again is harmless.
 */
export function hasSyncedToRemote(userId: string): boolean {
  return storageGet<string | boolean>(KEYS.REMOTE_SYNC) === userId;
}

export function markSyncedToRemote(userId: string): void {
  storageSet(KEYS.REMOTE_SYNC, userId);
}
