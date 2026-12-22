import type { KanaGroup, KanaTrainingMode } from '../../types/kana';
import type { KanjiJlptLevel, KanjiTrainingMode } from '../../types/kanji';

/**
 * What is left of the oldest attempts once a history has too many: totals, no longer single answers
 * (`foldAttempts` in history.ts). Readers add it to `attempts`; an object without it has the whole history listed.
 */
export interface AttemptArchive {
  /** Item id → [answered, right, skipped]. */
  items: Record<string, [attempts: number, correct: number, skipped: number]>;
  /** Local day (YYYY-MM-DD) → attempts, skips included. */
  days: Record<string, number>;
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
  totalQuestions: number;
  correctAnswers: number;
  answers: { questionId: string; selectedOptionId: string; isCorrect: boolean }[];
}

export interface StudySessionRecord {
  id: string;
  module: 'kana' | 'kanji' | 'vocabulary' | 'listening' | 'exam';
  startedAt: string;
  endedAt: string;
  itemsCount: number;
  correctCount: number;
}
