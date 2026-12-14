import type { JlptKanji, JlptListData, JlptListLevel, JlptListSummary, JlptWord } from '../types/jlpt';
import summary from './open/jlpt/summary.json';

/**
 * The JLPT word and kanji lists, generated into data/open/jlpt (CC BY-SA 4.0, decision D10).
 * Each level is its own chunk, fetched the first time a page asks for it, so the lists never
 * weigh on the main bundle. Only the counts below ship with the app.
 */
export const JLPT_LISTS = summary as JlptListSummary[];

type JsonModule = { default: unknown };

const LOADERS: Record<JlptListLevel, () => Promise<[JsonModule, JsonModule]>> = {
  n5: () => Promise.all([import('./open/jlpt/n5/words.json'), import('./open/jlpt/n5/kanji.json')]),
  n4: () => Promise.all([import('./open/jlpt/n4/words.json'), import('./open/jlpt/n4/kanji.json')]),
  n3: () => Promise.all([import('./open/jlpt/n3/words.json'), import('./open/jlpt/n3/kanji.json')]),
  n2: () => Promise.all([import('./open/jlpt/n2/words.json'), import('./open/jlpt/n2/kanji.json')]),
  n1: () => Promise.all([import('./open/jlpt/n1/words.json'), import('./open/jlpt/n1/kanji.json')]),
};

const loaded = new Map<JlptListLevel, JlptListData>();

export function isJlptListLevel(value: string | undefined): value is JlptListLevel {
  return value !== undefined && Object.hasOwn(LOADERS, value);
}

/** The list, if it has been loaded already; lets a page render it on its first pass. */
export function peekJlptList(level: JlptListLevel): JlptListData | undefined {
  return loaded.get(level);
}

export async function loadJlptList(level: JlptListLevel): Promise<JlptListData> {
  const cached = loaded.get(level);
  if (cached) return cached;
  const [words, kanji] = await LOADERS[level]();
  const data: JlptListData = { level, words: words.default as JlptWord[], kanji: kanji.default as JlptKanji[] };
  loaded.set(level, data);
  return data;
}

/**
 * Loads every list. The build-time prerender calls it before rendering, because renderToString
 * cannot wait for a chunk, so the static pages carry the full lists for crawlers.
 */
export async function preloadJlptLists(): Promise<void> {
  await Promise.all((Object.keys(LOADERS) as JlptListLevel[]).map((level) => loadJlptList(level)));
}
