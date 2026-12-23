import { useMemo } from 'react';
import { getKanjiStatsMap, getMasteredKanji, getWeakKanji } from '../services/progress/progress.local';
import type { KanjiItem } from '../types/kanji';
import type { KanaMark } from './useKanaMarks';

/** How well each kanji is known, in the same four states as the kana (useKanaMarks). */
export type KanjiMarks = Record<string, Omit<KanaMark, 'hand'>>;

export function useKanjiMarks(items: KanjiItem[]): KanjiMarks {
  return useMemo(() => {
    const ids = items.map(item => item.id);
    const stats = getKanjiStatsMap();
    const weak = new Set(getWeakKanji(ids, ids.length));
    const mastered = new Set(getMasteredKanji(ids));
    return Object.fromEntries(
      ids.map(id => {
        const { attempts, correct } = stats[id] ?? { attempts: 0, correct: 0 };
        return [id, { state: mastered.has(id) ? 'mastered' : weak.has(id) ? 'weak' : attempts > 0 ? 'learning' : 'new', attempts, correct }];
      }),
    );
  }, [items]);
}
