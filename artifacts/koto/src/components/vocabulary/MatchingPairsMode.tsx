import { useState, useCallback } from 'react';
import { useQuestionInView } from '../../hooks/useTopOf';
import type { VocabularyWord } from '../../types/vocabulary';
import { shuffle } from '../../utils/scoring';
import { recordWordAttempt } from '../../services/progress/progress.local';
import { PairBoard, PairRoundDone, type PairTile } from '../practice/PairBoard';
import { isShowingMiss, judgePair } from '../practice/pairs';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { meaningIn, type Locale } from '../../strings/locale';

type PairMode = 'reading' | 'meaning' | 'reading_and_meaning';

interface MatchingPairsModeProps {
  words: VocabularyWord[];
  pairMode?: PairMode;
  onAttempt?: (correct: boolean) => void;
}

type PairState = 'idle' | 'selected' | 'correct' | 'wrong';

/** One card of a pair. Its text is derived at render time, so a meaning always shows in the current locale. */
interface PairItem {
  wordId: string;
  word: VocabularyWord;
  state: PairState;
}

const BATCH_SIZE = 6;

function buildBatch(words: VocabularyWord[]): { left: PairItem[]; right: PairItem[] } {
  const batch = shuffle([...words]).slice(0, BATCH_SIZE);
  const toItem = (w: VocabularyWord): PairItem => ({ wordId: w.id, word: w, state: 'idle' });
  return { left: batch.map(toItem), right: shuffle(batch.map(toItem)) };
}

function rightText(word: VocabularyWord, pairMode: PairMode, locale: Locale): string {
  if (pairMode === 'reading') return word.romaji;
  if (pairMode === 'meaning') return meaningIn(word, locale);
  return `${word.romaji} — ${meaningIn(word, locale)}`;
}

export function MatchingPairsMode({ words, pairMode = 'reading_and_meaning', onAttempt }: MatchingPairsModeProps) {
  const t = useStrings().vocabulary;
  const { locale } = useLocale();
  const [batch, setBatch] = useState(() => buildBatch(words));
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [batchDone, setBatchDone] = useState(false);
  useQuestionInView(batchDone ? 'done' : 'board');

  const matched = batch.left.filter(i => i.state === 'correct').length;

  const handleLeftClick = useCallback((wordId: string) => {
    const item = batch.left.find(i => i.wordId === wordId);
    if (!item || item.state === 'correct' || isShowingMiss(batch.left)) return;
    setSelectedLeft(prev => prev === wordId ? null : wordId);
  }, [batch]);

  const handleRightClick = useCallback((wordId: string) => {
    const isCorrect = judgePair(selectedLeft, wordId, batch.right, i => i.wordId);
    if (selectedLeft === null || isCorrect === null) return;

    recordWordAttempt({
      wordId: selectedLeft,
      correct: isCorrect,
      weakReason: isCorrect ? undefined : 'reading',
      mode: 'matching_pairs',
    });
    setTotal(t => t + 1);
    if (isCorrect) setCorrect(c => c + 1);
    onAttempt?.(isCorrect);

    if (isCorrect) {
      setBatch(prev => ({
        left: prev.left.map(i => i.wordId === selectedLeft ? { ...i, state: 'correct' } : i),
        right: prev.right.map(i => i.wordId === wordId ? { ...i, state: 'correct' } : i),
      }));
      setSelectedLeft(null);
      // Check if batch is complete
      const newMatched = batch.left.filter(i => i.state === 'correct').length + 1;
      if (newMatched >= batch.left.length) {
        setBatchDone(true);
      }
    } else {
      // Flash wrong on both items briefly
      setBatch(prev => ({
        left: prev.left.map(i => i.wordId === selectedLeft ? { ...i, state: 'wrong' } : i),
        right: prev.right.map(i => i.wordId === wordId ? { ...i, state: 'wrong' } : i),
      }));
      setTimeout(() => {
        setBatch(prev => ({
          left: prev.left.map(i => i.wordId === selectedLeft ? { ...i, state: 'idle' } : i),
          right: prev.right.map(i => i.wordId === wordId ? { ...i, state: 'idle' } : i),
        }));
        setSelectedLeft(null);
      }, 600);
    }
  }, [selectedLeft, batch, onAttempt]);

  const handleNewBatch = useCallback(() => {
    setBatch(buildBatch(words));
    setBatchDone(false);
    setSelectedLeft(null);
  }, [words]);

  const markOf = (item: PairItem, isLeft: boolean): PairTile['mark'] => {
    if (item.state === 'correct') return 'correct';
    if (item.state === 'wrong') return 'wrong';
    if (isLeft && item.wordId === selectedLeft) return 'selected';
    return undefined;
  };

  if (batchDone) {
    return (
      <PairRoundDone
        pairs={batch.left.length}
        label={t.pairs.roundDone}
        summary={t.pairs.sessionScore(correct, total)}
        newRound={t.pairs.newRound}
        onNewRound={handleNewBatch}
        data-testid="matching-pairs-next-batch-btn"
      />
    );
  }

  return (
    <PairBoard
      instructions={t.pairs.instructions}
      matched={matched}
      pairs={batch.left.length}
      score={total > 0 && <>{t.pairs.found(matched, batch.left.length)} · <strong className="text-foreground">{correct}/{total}</strong></>}
      left={batch.left.map(item => ({
        id: item.wordId,
        label: item.word.japanese,
        mark: markOf(item, true),
        'data-testid': `matching-left-${item.wordId}`,
      }))}
      right={batch.right.map(item => ({
        id: item.wordId,
        label: rightText(item.word, pairMode, locale),
        mark: markOf(item, false),
        'data-testid': `matching-right-${item.wordId}`,
      }))}
      onLeft={handleLeftClick}
      onRight={handleRightClick}
      leftLang="ja"
      leftClassName="text-2xl"
      rightClassName="text-[15px]"
      data-testid="matching-pairs-grid"
    />
  );
}
