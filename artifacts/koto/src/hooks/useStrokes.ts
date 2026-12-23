import { useEffect, useMemo, useState } from 'react';
import { fetchStrokes, strokesAtHand } from '../data/strokeData';

const NOT_LOADED: string[][] = [];

/**
 * The strokes of the text on screen, one list per character. Empty until they arrive, and an answer for
 * a text that has already left the screen is ignored, however late it comes. The kana, once loaded, come at once.
 */
export function useStrokes(text: string): { glyphs: string[][]; loading: boolean } {
  const [loaded, setLoaded] = useState<{ text: string; glyphs: string[][] } | null>(null);

  const atHand = useMemo(() => strokesAtHand(text), [text]);

  useEffect(() => {
    if (!text || atHand) return;
    let left = false;
    fetchStrokes(text).then(glyphs => {
      if (!left) setLoaded({ text, glyphs });
    });
    return () => { left = true; };
  }, [text, atHand]);

  const current = loaded?.text === text ? loaded : null;
  return { glyphs: atHand ?? current?.glyphs ?? NOT_LOADED, loading: atHand === null && current === null };
}
