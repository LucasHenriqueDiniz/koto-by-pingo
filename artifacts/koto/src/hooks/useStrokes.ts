import { useEffect, useState } from 'react';
import { fetchStrokes } from '../data/strokeData';

const NOT_LOADED: string[][] = [];

/**
 * The strokes of the text on screen, one list per character. Empty until they arrive, and an answer for
 * a text that has already left the screen is ignored, however late it comes.
 */
export function useStrokes(text: string): { glyphs: string[][]; loading: boolean } {
  const [loaded, setLoaded] = useState<{ text: string; glyphs: string[][] } | null>(null);

  useEffect(() => {
    if (!text) return;
    let left = false;
    fetchStrokes(text).then(glyphs => {
      if (!left) setLoaded({ text, glyphs });
    });
    return () => { left = true; };
  }, [text]);

  const current = loaded?.text === text ? loaded : null;
  return { glyphs: current?.glyphs ?? NOT_LOADED, loading: current === null };
}
