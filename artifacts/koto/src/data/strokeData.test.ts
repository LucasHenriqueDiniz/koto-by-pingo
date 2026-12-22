import { beforeEach, describe, expect, it, vi } from 'vitest';

/** KanjiVG's files, by code point: き, small ゃ and あ. Anything else is a 404. */
const FILES: Record<string, string[]> = { '0304d': ['ki-1', 'ki-2'], '03083': ['ya-1'], '03042': ['a-1'] };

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

describe('the strokes of a kana', () => {
  it('are those of both characters in a combination', async () => {
    const fetchStrokes = await open();
    expect(await fetchStrokes('きゃ')).toEqual([['ki-1', 'ki-2'], ['ya-1']]);
    expect(await fetchStrokes('あ')).toEqual([['a-1']]);
  });

  it('are none when half of a combination did not load', async () => {
    const fetchStrokes = await open();
    answer = hex => (hex === '03083' ? new Response('', { status: 500 }) : fromKanjiVG(hex));
    expect(await fetchStrokes('きゃ')).toEqual([]);
  });

  it.each([
    ['no network', () => Promise.reject(new TypeError('Failed to fetch'))],
    ['a server error', () => new Response('', { status: 503 })],
    ['a login page of the wi-fi', () => new Response('')],
  ])('are asked for again after %s', async (_case, failure) => {
    const fetchStrokes = await open();
    answer = failure;
    expect(await fetchStrokes('あ')).toEqual([]);
    answer = fromKanjiVG;
    expect(await fetchStrokes('あ')).toEqual([['a-1']]);
  });

  it('are asked for once when they are there, and once when KanjiVG has none', async () => {
    const fetchStrokes = await open();
    for (let i = 0; i < 3; i++) {
      await fetchStrokes('あ');
      expect(await fetchStrokes('x')).toEqual([]);
    }
    expect(asked).toEqual(['03042', '00078']);
  });
});
