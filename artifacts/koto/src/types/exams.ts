import type { LocalizedText } from '../strings/locale';

/** The text is written per locale; a Japanese option reads the same in both (sameInEveryLocale). */
export interface Option {
  id: string;
  text: LocalizedText;
}

export interface Question {
  id: string;
  type: string;
  prompt: LocalizedText;
  japaneseText?: string;
  reading?: string;
  audioUrl?: string;
  imageUrl?: string;
  options: Option[];
  correctOptionId: string;
  explanation?: LocalizedText;
  tags: string[];
  difficulty: 1 | 2 | 3 | 4 | 5;
}

export interface Section {
  id: string;
  title: LocalizedText;
  type: 'vocabulary' | 'grammar' | 'reading' | 'listening';
  timeLimitMinutes?: number;
  questions: Question[];
}

/** How an exam is taken: against the clock, as the real one, or as a practice with no clock. */
export type ExamMode = 'timed' | 'practice';

export interface Exam {
  id: string;
  slug: string;
  title: LocalizedText;
  level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  description: LocalizedText;
  estimatedMinutes: number;
  sections: Section[];
}
