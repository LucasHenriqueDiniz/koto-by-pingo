import { beforeEach, describe, expect, it, vi } from 'vitest';

/** KanjiVG's files, by code point: 木, 林 and 一. Anything else is a 404. */
const FILES: Record<string, string[]> = { '06728': ['ki-1', 'ki-2'], '06797': ['hayashi-1'], '04e00': ['ichi-1'] };

/** Just enough of the browser's parser: the paths of the stroke group. */
class FakeDOMParser {
  parseFromString(text: string) {
    const paths = text.split(' ').filter(Boolean).map(d => ({ getAttribute: () => d }));
    return { querySelector: () => null, querySelectorAll: () => paths };
  }
}

const asked: string[] = [];
let answer: (hex: string) => Response | Promise<Response>;
const fromKanjiVG = (hex: string) =>
  FILES[hex] ? new Response(FILES[hex].join(' ')) : new Response('', { status: 404 });

/** The module as a new page load gets it: with nothing cached. */
async function open() {
  vi.resetModules();
  return (await import('./strokeData')).fetchStrokes;
}

beforeEach(() => {
  asked.length = 0;
  answer = fromKanjiVG;
  vi.stubGlobal('DOMParser', FakeDOMParser);
  vi.stubGlobal('fetch', async (url: string) => {
    const hex = /([0-9a-f]+)\.svg$/.exec(url)![1];
    asked.push(hex);
    return answer(hex);
  });
});

describe('the strokes of a kanji', () => {
  it('are those of both characters in a pair', async () => {
    const fetchStrokes = await open();
    expect(await fetchStrokes('木林')).toEqual([['ki-1', 'ki-2'], ['hayashi-1']]);
    expect(await fetchStrokes('一')).toEqual([['ichi-1']]);
  });

  it('are none when half of a pair did not load', async () => {
    const fetchStrokes = await open();
    answer = hex => (hex === '06797' ? new Response('', { status: 500 }) : fromKanjiVG(hex));
    expect(await fetchStrokes('木林')).toEqual([]);
  });

  it.each([
    ['no network', () => Promise.reject(new TypeError('Failed to fetch'))],
    ['a server error', () => new Response('', { status: 503 })],
    ['a login page of the wi-fi', () => new Response('')],
  ])('are asked for again after %s', async (_case, failure) => {
    const fetchStrokes = await open();
    answer = failure;
    expect(await fetchStrokes('一')).toEqual([]);
    answer = fromKanjiVG;
    expect(await fetchStrokes('一')).toEqual([['ichi-1']]);
  });

  it('are asked for once when they are there, and once when KanjiVG has none', async () => {
    const fetchStrokes = await open();
    for (let i = 0; i < 3; i++) {
      await fetchStrokes('一');
      expect(await fetchStrokes('x')).toEqual([]);
    }
    expect(asked).toEqual(['04e00', '00078']);
  });
});

describe('the strokes of a kana', () => {
  it('come with the app, with no request: both characters of a combination', async () => {
    const fetchStrokes = await open();
    const [ki, ya] = await fetchStrokes('きゃ');
    expect(ki).toHaveLength(4);
    expect(ya).toHaveLength(3);
    expect(asked).toEqual([]);
  });

  it('are at hand without waiting once loaded, and a kanji is not', async () => {
    vi.resetModules();
    const { loadKana, strokesAtHand } = await import('./strokeData');
    expect(strokesAtHand('あ')).toBeNull();
    await loadKana();
    expect(strokesAtHand('きゃ')?.map(strokes => strokes.length)).toEqual([4, 3]);
    expect(strokesAtHand('木')).toBeNull();
  });

  it('are there for every kana of the lessons', async () => {
    const { allKana } = await import('./kana');
    const fetchStrokes = await open();
    for (const { character } of allKana) {
      expect((await fetchStrokes(character)).length, character).toBe([...character].length);
    }
    expect(asked).toEqual([]);
  });
});
