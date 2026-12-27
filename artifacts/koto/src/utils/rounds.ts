import { shuffle } from './scoring';

/**
 * Up to `size` items in random order, no two with the same key. On one screen two items that read or
 * sound the same are two right answers, and the mode accepts only one of them.
 */
export function pickDistinct<T>(items: readonly T[], size: number, keyOf: (item: T) => string): T[] {
  const taken = new Set<string>();
  return shuffle([...items])
    .filter(item => {
      const key = keyOf(item);
      if (taken.has(key)) return false;
      taken.add(key);
      return true;
    })
    .slice(0, size);
}
