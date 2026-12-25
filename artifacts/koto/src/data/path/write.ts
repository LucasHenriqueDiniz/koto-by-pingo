import type { BuildQuestion, ChoiceQuestion, LessonBlock, PathExample, WalkStop } from '../../types/path';
import type { LocalizedText } from '../../strings/locale';
// .ts extensions let the content check import this file under plain Node.
import { sameInEveryLocale } from '../../strings/locale.ts';

/**
 * Short names to write a lesson with, so that its file reads as the lesson and not as objects
 * (docs/claude/lesson-style.md). Prose is pt-BR; a pair is [pt-BR, English].
 */
type Pair = [pt: string, en: string];
const localized = ([pt, en]: Pair): LocalizedText => ({ 'pt-BR': pt, en });

export const text = (text: string): LessonBlock => ({ kind: 'paragraph', text });
export const part = (title: string): LessonBlock => ({ kind: 'part', title });
export const mistake = (text: string): LessonBlock => ({ kind: 'mistake', text });
export const tip = (title: string, text: string): LessonBlock => ({ kind: 'tip', title, text });
export const change = (...items: [from: string, to: string, note: string][]): LessonBlock => ({ kind: 'change', items: items.map(([from, to, note]) => ({ from, to, note })) });
export const check = (question: ChoiceQuestion): LessonBlock => ({ kind: 'check', question });

/** A sentence; `reading` when it has kanji. */
export const line = (japanese: string, romaji: string, meaning: Pair, reading?: string): PathExample => ({ japanese, ...(reading ? { reading } : {}), romaji, translation: localized(meaning) });
export const examples = (...items: PathExample[]): LessonBlock => ({ kind: 'examples', items });

export const walk = (sentence: PathExample, ...stops: WalkStop[]): LessonBlock => ({ kind: 'walk', sentence, stops });
export const stop = (role: WalkStop['role'], sign: string, label: string, words: string, gloss: string, text: string): WalkStop => ({ role, sign, label, words, gloss, text });
/** A word that takes no particle: きのう, いま. */
export const bare = (label: string, words: string, gloss: string, text: string): WalkStop => ({ role: 'time', label, words, gloss, text });
/** A clause that ends in the noun after it. */
export const shortcut = (words: string, gloss: string, text: string): WalkStop => ({ role: 'shortcut', label: 'atalho', words, gloss, text });
export const hidden = (words: string, sign: string, gloss: string, text: string): WalkStop => ({ role: 'hidden', sign, words, gloss, text });
export const arrival = (words: string, gloss: string, text: string): WalkStop => ({ role: 'arrival', words, gloss, text });

type More = Pick<ChoiceQuestion, 'japanese' | 'clock' | 'spoken'>;

/** The first option is the right one: the page shuffles them. An option in words is a pair; one in Japanese, a string. */
export const pick = (id: string, prompt: Pair, options: (string | Pair)[], explanation: string, more: More = {}): ChoiceQuestion => ({
  id,
  prompt: localized(prompt),
  ...more,
  options: options.map(option => (typeof option === 'string' ? sameInEveryLocale(option) : localized(option))),
  answer: 0,
  explanation,
});

/** The pieces in their order, and the ones that do not belong. */
export const build = (id: string, prompt: Pair, pieces: string[], extra: string[], explanation: string, more: More & Pick<BuildQuestion, 'also'> = {}): BuildQuestion => ({
  id, prompt: localized(prompt), ...more, pieces, extra, explanation,
});
