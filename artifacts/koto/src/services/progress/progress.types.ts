import type { KanaGroup, KanaTrainingMode } from '../../types/kana';
import type { KanjiJlptLevel, KanjiTrainingMode } from '../../types/kanji';
import type { ExamMode } from '../../types/exams';

/**
 * What is left of the oldest attempts once a history has too many: totals, no longer single answers
 * (`foldAttempts` in history.ts). Readers add it to `attempts`; an object without it has the whole history listed.
 */
export interface AttemptArchive {
  /** Item id → [answered, right, skipped]. */
  items: Record<string, [attempts: number, correct: number, skipped: number]>;
  /** Local day (YYYY-MM-DD) → attempts, skips included. */
  days: Record<string, number>;
  /** The date everything before which is counted here, and nothing listed is. Missing in the older ones: read it with `archiveStart`. */
  before?: string;
}

export interface KanaProgress {
  attempts: KanaAttemptRecord[];
  lastUpdated: string;
  archive?: AttemptArchive;
}

export interface KanaAttemptRecord {
  kanaId: string;
  correct: boolean;
  timestamp: string;
  /** Skipped attempt — counts neither as correct/wrong nor towards mastery/difficulty. */
  skipped?: boolean;
  mode?: KanaTrainingMode;
  group?: KanaGroup;
}

export interface KanaGroupStats {
  group: KanaGroup;
  attempts: number;
  correct: number;
  accuracy: number;
}

export interface KanaCharacterStats {
  kanaId: string;
  attempts: number;
  correct: number;
  errors: number;
  skipped: number;
  accuracy: number;
}

export interface KanjiProgress {
  attempts: KanjiAttemptRecord[];
  lastUpdated: string;
  archive?: AttemptArchive;
}

export interface KanjiAttemptRecord {
  kanjiId: string;
  correct: boolean;
  timestamp: string;
  /** Skipped attempt — counts neither as correct/wrong nor towards mastery/difficulty. */
  skipped?: boolean;
  mode?: KanjiTrainingMode;
  jlptLevel?: KanjiJlptLevel;
}

export interface KanjiLevelStats {
  level: KanjiJlptLevel;
  attempts: number;
  correct: number;
  accuracy: number;
}

export interface KanjiCharacterStats {
  kanjiId: string;
  attempts: number;
  correct: number;
  errors: number;
  skipped: number;
  accuracy: number;
}

export interface VocabProgress {
  attempts: VocabAttemptRecord[];
  lastUpdated: string;
  archive?: AttemptArchive;
}

export interface VocabAttemptRecord {
  vocabId: string;
  correct: boolean;
  timestamp: string;
}

export interface WordProgressRecord {
  wordId: string;
  attempts: number;
  correct: number;
  lastSeen: string;
  weakReasons: {
    reading: number;
    meaning: number;
    listening: number;
    typing: number;
  };
}

export interface ExamAttemptRecord {
  id: string;
  examId: string;
  examSlug: string;
  startedAt: string;
  completedAt: string;
  /** Missing in the attempts from before it existed, in December 2026. */
  mode?: ExamMode;
  /** What the score is over: every question in a timed exam, the answered ones in a practice (`scoreAttempt`). */
  totalQuestions: number;
  correctAnswers: number;
  /** The questions answered. Attempts of June 2026 also list the skipped ones, with an empty option. */
  answers: { questionId: string; selectedOptionId: string; isCorrect: boolean }[];
}

/** A mock exam that is being taken, as it is stored so it can go on after the page is gone. */
export interface ExamInProgress {
  /** Tells this run from another one of the same exam. The attempt it becomes takes it. */
  id: string;
  mode: ExamMode;
  /** The last write of an answer or a position. A tab that finds another value here is behind another tab. */
  savedAt: string;
  /** Time on the clock, which only runs while the exam is open. Always 0 in a practice. */
  seconds: number;
  /** The question on screen, named as in `answers`. */
  position: string;
  /** `<section id>/<question id>` → option id. */
  answers: Record<string, string>;
}

export interface StudySessionRecord {
  id: string;
  module: 'kana' | 'kanji' | 'vocabulary' | 'listening' | 'exam';
  startedAt: string;
  endedAt: string;
  itemsCount: number;
  correctCount: number;
}
