import { useMemo } from 'react';
import { getKanaStatsMap, getMasteredKana, getWeakKana } from '../services/progress/progress.local';
import { getHandwriting } from '../services/progress/handwriting.local';
import type { KanaItem } from '../types/kana';

/** How well a kana is known, by the module's own criteria (docs/claude/patterns.md, "Progress criteria"). */
export type KanaState = 'new' | 'learning' | 'weak' | 'mastered';

export interface KanaMark {
  state: KanaState;
  attempts: number;
  correct: number;
  /** The learner's own handwriting of it, one path per stroke. */
  hand?: string[];
}

export type KanaMarks = Record<string, KanaMark>;

/** What the notebook shows on each kana's square. Read again when `revision` changes. */
export function useKanaMarks(items: KanaItem[], revision = 0): KanaMarks {
  return useMemo(() => {
    const ids = items.map(item => item.id);
    const stats = getKanaStatsMap();
    const weak = new Set(getWeakKana(ids, ids.length));
    const mastered = new Set(getMasteredKana(ids));
    const handwriting = getHandwriting();
    return Object.fromEntries(
      ids.map(id => {
        const { attempts, correct } = stats[id] ?? { attempts: 0, correct: 0 };
        const hand = handwriting[id];
        const state: KanaState = mastered.has(id) ? 'mastered' : weak.has(id) ? 'weak' : attempts > 0 || hand ? 'learning' : 'new';
        return [id, { state, attempts, correct, hand }];
      }),
    );
  }, [items, revision]);
}
