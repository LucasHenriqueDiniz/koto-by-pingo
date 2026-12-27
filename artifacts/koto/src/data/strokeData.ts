const BASE = 'https://cdn.jsdelivr.net/gh/KanjiVG/kanjivg@master/kanji/';

/** What is known for good: a character's strokes, or that KanjiVG has no file for it. */
const cache = new Map<string, string[] | 'not-found'>();

/** The kana ship with the app (kanaStrokes.json, made by scripts/kana-strokes.mjs) and load with the first one asked. */
let kana: Promise<Record<string, string[]>> | undefined;
let kanaAtHand: Record<string, string[]> | undefined;

/**
 * The kanji of the kanji pages, only in the installed app (kanjiStrokes.json, by the same script): it is used with no
 * network, and there the board to write on would stay empty. The site asks the CDN for them one by one.
 */
let kanji: Promise<Record<string, string[]>> | undefined;
function loadKanji(): Promise<Record<string, string[]>> {
  if (import.meta.env.MODE !== 'android') return Promise.resolve({});
  kanji ??= import('./kanjiStrokes.json').then(file => file.default as Record<string, string[]>);
  return kanji;
}

/** Fetches the strokes of the kana ahead, so a page that opens on one has them in its first render. */
export function loadKana(): Promise<Record<string, string[]>> {
  kana ??= import('./kanaStrokes.json').then(
    file => (kanaAtHand = file.default as Record<string, string[]>),
    () => {
      kana = undefined;
      return {};
    },
  );
  return kana;
}

const isKana = (character: string) => /[\u3041-\u30ff]/.test(character);

async function fetchCharacter(character: string): Promise<string[]> {
  if (isKana(character)) {
    const strokes = (await loadKana())[character];
    if (strokes) return strokes;
  } else {
    const strokes = (await loadKanji())[character];
    if (strokes) return strokes;
  }

  const hex = character.codePointAt(0)!.toString(16).padStart(5, '0');
  const cached = cache.get(hex);
  if (cached !== undefined) return cached === 'not-found' ? [] : cached;

  try {
    const res = await fetch(`${BASE}${hex}.svg`);
    if (res.status === 404) cache.set(hex, 'not-found');
    // Any other failure (no network, a server error) is of the moment: the next time asks again.
    if (!res.ok) return [];

    const text = await res.text();
    const doc = new DOMParser().parseFromString(text, 'image/svg+xml');

    const strokeGroup = doc.querySelector('[id^="kvg:StrokePaths"]');
    const nodes = strokeGroup
      ? strokeGroup.querySelectorAll('path')
      : doc.querySelectorAll('path');

    const strokes = Array.from(nodes)
      .map(p => p.getAttribute('d') ?? '')
      .filter(d => d.length > 0);

    if (strokes.length > 0) cache.set(hex, strokes);
    return strokes;
  } catch {
    return [];
  }
}

/** The strokes of a text of kana without waiting, once they are loaded; null when they have to be fetched. */
export function strokesAtHand(text: string): string[][] | null {
  const glyphs = [...text].map(character => kanaAtHand?.[character]);
  return glyphs.length > 0 && glyphs.every(strokes => strokes !== undefined) ? glyphs : null;
}

/**
 * The strokes of each character of the text, in writing order: one list for あ, two for きゃ, whose small
 * ゃ has a file of its own. Empty when any of them is missing, because part of a kana is not the kana.
 */
export async function fetchStrokes(text: string): Promise<string[][]> {
  const glyphs = await Promise.all([...text].map(fetchCharacter));
  return glyphs.every(strokes => strokes.length > 0) ? glyphs : [];
}
