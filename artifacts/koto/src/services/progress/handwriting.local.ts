import { storageGet, storageSet } from '../../utils/storage';

/**
 * The kana the learner wrote by hand, to show in the notebook in place of the printed ones: kana id → one SVG
 * path per stroke, on KanjiVG's 109 × 109 square. Decoration, not progress: nothing counts from it, it is not
 * synced, and a browser with no room for it just keeps showing the printed kana.
 */
const KEY = 'kana_handwriting';

export type Handwriting = Record<string, string[]>;

export function getHandwriting(): Handwriting {
  return storageGet<Handwriting>(KEY) ?? {};
}

export function saveHandwriting(kanaId: string, strokes: string[]): void {
  storageSet(KEY, { ...getHandwriting(), [kanaId]: strokes });
}
