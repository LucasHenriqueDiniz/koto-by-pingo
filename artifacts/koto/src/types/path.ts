import type { LocalizedText } from '../strings/locale';

/**
 * The learning path at /trilha: ordered levels, each a list of steps. Lesson prose and mnemonics are pt-BR only
 * (decision D11); titles, summaries, example translations and non-Japanese quiz options carry both locales (D9).
 */

/** URL segment of a level: /trilha/<id>. */
export type PathLevelId = 'nivel-0' | 'nivel-1' | 'n5' | 'n4' | 'n3' | 'n2' | 'n1';

export interface PathExample {
  /** As written: kana with spaces between phrases at level 1, normal script from N5 on. */
  japanese: string;
  /** Kana reading, when `japanese` has kanji. */
  reading?: string;
  romaji: string;
  translation: LocalizedText;
}

/** A block of a lesson. Text is pt-BR (D11). */
export type LessonBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'examples'; items: PathExample[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'tip'; title: string; text: string };

export interface QuizQuestion {
  /** Stable: a saved best score refers to the step, not to questions, but ids keep the content check honest. */
  id: string;
  /** The instruction, e.g. "Complete com a partícula certa". */
  prompt: LocalizedText;
  /** The Japanese the question is about, with ＿＿ where the answer goes. */
  japanese?: string;
  /** Four options or fewer; a Japanese option uses sameInEveryLocale. */
  options: LocalizedText[];
  /** Index into `options`. */
  answer: number;
  /** Why the answer is right, shown after answering. pt-BR (D11). */
  explanation: string;
}

export interface ExternalLink {
  href: string;
  /** Where it leads: "NHK, aula 4". */
  label: string;
  /** Language and length, and whom it is for. pt-BR, like the rest of the lesson (D11). */
  about: string;
  /** What to look at there, and where it differs from our lesson. pt-BR. */
  what: string;
  /** How to get subtitles in Portuguese, when `href` is a video in English. pt-BR. */
  subtitles?: string;
  /** The same lesson in writing, when `href` is a video. */
  transcript?: string;
}

interface PathStepBase {
  /** URL segment, unique across the path: /trilha/<level>/<id>. */
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
}

/** Learn a set of kana, then practise them with the kana modes. Done when every kana is mastered. */
export interface KanaStep extends PathStepBase {
  kind: 'kana';
  /** ids in data/kana.ts, in teaching order. */
  kanaIds: string[];
  /** Short pt-BR introduction shown above the characters. */
  intro: LessonBlock[];
}

/** Read, then answer a quiz. Done when the quiz reaches PASS_SCORE. */
export interface LessonStep extends PathStepBase {
  kind: 'lesson';
  blocks: LessonBlock[];
  quiz: QuizQuestion[];
  /** Optional deeper study elsewhere: at most two links (data/path/furtherReading.ts); nothing copied. */
  furtherReading?: ExternalLink[];
}

export type PathStep = KanaStep | LessonStep;

/** A tool that already exists for the level (kanji trainer, vocabulary, mock exam). */
export interface PathTool {
  href: string;
  label: LocalizedText;
}

export interface PathLevel {
  id: PathLevelId;
  /** Short badge: '0', '1', 'N5'… */
  badge: string;
  title: LocalizedText;
  summary: LocalizedText;
  steps: PathStep[];
  tools: PathTool[];
}

/** A step without its lesson (data/path/outline.ts): enough to name it, link it and tell whether it is done. */
export interface PathOutlineStep extends PathStepBase {
  kind: PathStep['kind'];
  /** Kana steps only. */
  kanaIds?: string[];
}

export interface PathOutlineLevel extends Pick<PathLevel, 'id' | 'badge' | 'title' | 'summary'> {
  steps: PathOutlineStep[];
}

/** What `koto:path_progress` stores per step. */
export interface PathStepRecord {
  /** Best quiz score, 0–100. Absent for kana steps, whose state comes from kana progress. */
  bestScore?: number;
  /** ISO date the step first counted as done. */
  completedAt?: string;
  /** Set by the placement test when the learner showed they already know it. */
  testedOut?: boolean;
}
