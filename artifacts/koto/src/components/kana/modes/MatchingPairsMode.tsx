import { useState, useCallback, useMemo } from 'react';
import { useQuestionInView } from '../../../hooks/useTopOf';
import type { KanaItem } from '../../../types/kana';
import { pickDistinct } from '../../../utils/rounds';
import { shuffle } from '../../../utils/scoring';
import { recordKanaAttempt } from '../../../services/progress/progress.local';
import { PAIR_COLORS, PairBoard, PairRoundDone, type PairTile } from '../../practice/PairBoard';
import { isShowingMiss, judgePair } from '../../practice/pairs';
import { useStrings } from '../../../contexts/LocaleContext';


interface MatchingPairsModeProps {
  items: KanaItem[];
}

type PairState = 'idle' | 'selected' | 'correct' | 'wrong';
type PairMark = 'selected' | 'correct' | 'wrong';

interface PairItem {
  kanaId: string;
  displayText: string;
  state: PairState;
}

const BATCH_SIZE = 6;

/** The right column shows only the romaji, so a round never has ず with づ, nor や with ヤ. */
export function buildBatch(items: KanaItem[]): { left: PairItem[]; right: PairItem[] } {
  const batch = pickDistinct(items, BATCH_SIZE, k => k.romaji);
  const left: PairItem[] = batch.map(k => ({ kanaId: k.id, displayText: k.character, state: 'idle' }));
  const right: PairItem[] = shuffle(batch.map(k => ({ kanaId: k.id, displayText: k.romaji, state: 'idle' as PairState })));
  return { left, right };
}

export function MatchingPairsMode({ items }: MatchingPairsModeProps) {
  const [batch, setBatch] = useState(() => buildBatch(items));
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [batchDone, setBatchDone] = useState(false);
  useQuestionInView(batchDone ? 'done' : 'board');
  const [matchColor, setMatchColor] = useState<Record<string, string>>({});
  const t = useStrings().kana.matching;

  const itemMap = useMemo(() => new Map(items.map(k => [k.id, k])), [items]);

  const matched = batch.left.filter(i => i.state === 'correct').length;

  const handleLeftClick = useCallback((kanaId: string) => {
    const item = batch.left.find(i => i.kanaId === kanaId);
    if (!item || item.state === 'correct' || isShowingMiss(batch.left)) return;
    setSelectedLeft(prev => prev === kanaId ? null : kanaId);
  }, [batch]);

  const handleRightClick = useCallback((kanaId: string) => {
    const isCorrect = judgePair(selectedLeft, kanaId, batch.right, i => i.kanaId);
    if (selectedLeft === null || isCorrect === null) return;

    const sourceKana = itemMap.get(selectedLeft);
    if (sourceKana) {
      recordKanaAttempt(sourceKana.id, isCorrect, { mode: 'matching_pairs', group: sourceKana.group });
    }
    setTotal(t => t + 1);
    if (isCorrect) setCorrect(c => c + 1);

    if (isCorrect) {
      setBatch(prev => ({
        left: prev.left.map(i => i.kanaId === selectedLeft ? { ...i, state: 'correct' } : i),
        right: prev.right.map(i => i.kanaId === kanaId ? { ...i, state: 'correct' } : i),
      }));
      setMatchColor(prev => ({ ...prev, [selectedLeft]: PAIR_COLORS[Object.keys(prev).length % PAIR_COLORS.length] }));
      setSelectedLeft(null);
      const newMatched = batch.left.filter(i => i.state === 'correct').length + 1;
      if (newMatched >= batch.left.length) {
        setBatchDone(true);
      }
    } else {
      setBatch(prev => ({
        left: prev.left.map(i => i.kanaId === selectedLeft ? { ...i, state: 'wrong' } : i),
        right: prev.right.map(i => i.kanaId === kanaId ? { ...i, state: 'wrong' } : i),
      }));
      setTimeout(() => {
        setBatch(prev => ({
          left: prev.left.map(i => i.kanaId === selectedLeft ? { ...i, state: 'idle' } : i),
          right: prev.right.map(i => i.kanaId === kanaId ? { ...i, state: 'idle' } : i),
        }));
        setSelectedLeft(null);
      }, 600);
    }
  }, [selectedLeft, batch, itemMap]);

  const handleNewBatch = useCallback(() => {
    setBatch(buildBatch(items));
    setBatchDone(false);
    setSelectedLeft(null);
    setMatchColor({});
  }, [items]);

  const markOf = (item: PairItem, isLeft: boolean): PairMark | undefined => {
    if (item.state === 'correct') return 'correct';
    if (item.state === 'wrong') return 'wrong';
    if (isLeft && item.kanaId === selectedLeft) return 'selected';
    return undefined;
  };

  // や and ヤ are two kana and one pair: with nothing to mix it up with, its answer means nothing.
  if (batch.left.length < 2) {
    return (
      <p className="pg-statement text-(--color-text-secondary)">{t.tooFew}</p>
    );
  }

  if (batchDone) {
    return (
      <PairRoundDone
        pairs={batch.left.length}
        label={t.roundDone}
        summary={t.sessionSummary(correct, total)}
        newRound={t.newRound}
        onNewRound={handleNewBatch}
        data-testid="kana-matching-next-batch-btn"
      />
    );
  }

  const tileOf = (item: PairItem, isLeft: boolean): PairTile => ({
    id: item.kanaId,
    label: item.displayText,
    mark: markOf(item, isLeft),
    dot: item.state === 'correct' ? matchColor[item.kanaId] : undefined,
    'data-testid': `kana-matching-${isLeft ? 'left' : 'right'}-${item.kanaId}`,
  });

  return (
    <PairBoard
      instructions={t.instructions}
      matched={matched}
      pairs={batch.left.length}
      score={total > 0 && <>{matched}/{batch.left.length}{t.pairsSuffix}<strong className="text-foreground">{correct}/{total}</strong>{t.correctSuffix}</>}
      left={batch.left.map(item => tileOf(item, true))}
      right={batch.right.map(item => tileOf(item, false))}
      onLeft={handleLeftClick}
      onRight={handleRightClick}
      leftLang="ja"
      leftClassName="text-3xl"
      rightClassName="font-hand text-[22px]"
      data-testid="kana-matching-grid"
    />
  );
}
