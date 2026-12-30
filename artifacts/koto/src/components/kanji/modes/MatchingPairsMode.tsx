import { useState, useCallback, useMemo } from 'react';
import { useQuestionInView } from '../../../hooks/useTopOf';
import type { KanjiItem } from '../../../types/kanji';
import { shuffle } from '../../../utils/scoring';
import { recordKanjiAttempt } from '../../../services/progress/progress.local';
import { PAIR_COLORS, PairBoard, PairRoundDone, type PairTile } from '../../practice/PairBoard';
import { isShowingMiss, judgePair } from '../../practice/pairs';
import { useLocale, useStrings } from '../../../contexts/LocaleContext';
import { meaningIn } from '../../../strings/locale';


interface MatchingPairsModeProps {
  items: KanjiItem[];
}

type PairState = 'idle' | 'selected' | 'correct' | 'wrong';

/** One button of the grid: the kanji on the left, its meaning (in the current locale) on the right. */
interface PairItem {
  kanjiId: string;
  kanji: KanjiItem;
  state: PairState;
}

const BATCH_SIZE = 6;

function buildBatch(items: KanjiItem[], size: number): { left: PairItem[]; right: PairItem[] } {
  const batch = shuffle([...items]).slice(0, size);
  const left: PairItem[] = batch.map(k => ({ kanjiId: k.id, kanji: k, state: 'idle' }));
  const right: PairItem[] = shuffle(batch.map(k => ({ kanjiId: k.id, kanji: k, state: 'idle' as PairState })));
  return { left, right };
}

export function MatchingPairsMode({ items }: MatchingPairsModeProps) {
  const size = Math.min(BATCH_SIZE, items.length);
  const [batch, setBatch] = useState(() => buildBatch(items, size));
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [batchDone, setBatchDone] = useState(false);
  useQuestionInView(batchDone ? 'done' : 'board');
  const [matchColor, setMatchColor] = useState<Record<string, string>>({});
  const copy = useStrings().kanji.matchingPairs;
  const { locale } = useLocale();

  const itemMap = useMemo(() => new Map(items.map(k => [k.id, k])), [items]);

  const matched = batch.left.filter(i => i.state === 'correct').length;

  const handleLeftClick = useCallback((kanjiId: string) => {
    const item = batch.left.find(i => i.kanjiId === kanjiId);
    if (!item || item.state === 'correct' || isShowingMiss(batch.left)) return;
    setSelectedLeft(prev => prev === kanjiId ? null : kanjiId);
  }, [batch]);

  const handleRightClick = useCallback((kanjiId: string) => {
    const isCorrect = judgePair(selectedLeft, kanjiId, batch.right, i => i.kanjiId);
    if (selectedLeft === null || isCorrect === null) return;

    const sourceKanji = itemMap.get(selectedLeft);
    if (sourceKanji) {
      recordKanjiAttempt(sourceKanji.id, isCorrect, { mode: 'matching_pairs', jlptLevel: sourceKanji.jlptLevel });
    }
    setTotal(t => t + 1);
    if (isCorrect) setCorrect(c => c + 1);

    if (isCorrect) {
      setBatch(prev => ({
        left: prev.left.map(i => i.kanjiId === selectedLeft ? { ...i, state: 'correct' } : i),
        right: prev.right.map(i => i.kanjiId === kanjiId ? { ...i, state: 'correct' } : i),
      }));
      setMatchColor(prev => ({ ...prev, [selectedLeft]: PAIR_COLORS[Object.keys(prev).length % PAIR_COLORS.length] }));
      setSelectedLeft(null);
      const newMatched = batch.left.filter(i => i.state === 'correct').length + 1;
      if (newMatched >= batch.left.length) {
        setBatchDone(true);
      }
    } else {
      setBatch(prev => ({
        left: prev.left.map(i => i.kanjiId === selectedLeft ? { ...i, state: 'wrong' } : i),
        right: prev.right.map(i => i.kanjiId === kanjiId ? { ...i, state: 'wrong' } : i),
      }));
      setTimeout(() => {
        setBatch(prev => ({
          left: prev.left.map(i => i.kanjiId === selectedLeft ? { ...i, state: 'idle' } : i),
          right: prev.right.map(i => i.kanjiId === kanjiId ? { ...i, state: 'idle' } : i),
        }));
        setSelectedLeft(null);
      }, 600);
    }
  }, [selectedLeft, batch, itemMap]);

  const handleNewBatch = useCallback(() => {
    setBatch(buildBatch(items, size));
    setBatchDone(false);
    setSelectedLeft(null);
    setMatchColor({});
  }, [items, size]);

  const markOf = (item: PairItem, isLeft: boolean): PairTile['mark'] => {
    if (item.state === 'correct') return 'correct';
    if (item.state === 'wrong') return 'wrong';
    if (isLeft && item.kanjiId === selectedLeft) return 'selected';
    return undefined;
  };

  if (size < 2) {
    return <p className="pg-statement text-(--color-text-secondary)">{copy.tooFew}</p>;
  }

  if (batchDone) {
    return (
      <PairRoundDone
        pairs={batch.left.length}
        label={copy.roundDone}
        summary={copy.sessionScore(correct, total)}
        newRound={copy.newRound}
        onNewRound={handleNewBatch}
        data-testid="kanji-matching-next-batch-btn"
      />
    );
  }

  const tileOf = (item: PairItem, isLeft: boolean): PairTile => ({
    id: item.kanjiId,
    label: isLeft ? item.kanji.character : meaningIn(item.kanji, locale),
    mark: markOf(item, isLeft),
    dot: item.state === 'correct' ? matchColor[item.kanjiId] : undefined,
    'data-testid': `kanji-matching-${isLeft ? 'left' : 'right'}-${item.kanjiId}`,
  });

  return (
    <PairBoard
      instructions={copy.instructions}
      matched={matched}
      pairs={batch.left.length}
      score={total > 0 && <>{matched}/{batch.left.length}{copy.pairsSuffix}<strong className="text-foreground">{correct}/{total}</strong>{copy.correctSuffix}</>}
      left={batch.left.map(item => tileOf(item, true))}
      right={batch.right.map(item => tileOf(item, false))}
      onLeft={handleLeftClick}
      onRight={handleRightClick}
      leftLang="ja"
      leftClassName="text-3xl"
      rightClassName="text-[15px]"
      data-testid="kanji-matching-grid"
    />
  );
}
