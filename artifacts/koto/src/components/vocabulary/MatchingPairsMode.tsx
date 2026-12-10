import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import type { VocabularyWord } from '../../types/vocabulary';
import { shuffle } from '../../utils/scoring';
import { recordWordAttempt } from '../../services/progress/progress.local';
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

  const matched = batch.left.filter(i => i.state === 'correct').length;

  const handleLeftClick = useCallback((wordId: string) => {
    const item = batch.left.find(i => i.wordId === wordId);
    if (!item || item.state === 'correct') return;
    setSelectedLeft(prev => prev === wordId ? null : wordId);
  }, [batch]);

  const handleRightClick = useCallback((wordId: string) => {
    if (!selectedLeft) return;
    const rightItem = batch.right.find(i => i.wordId === wordId);
    if (!rightItem || rightItem.state === 'correct') return;

    const isCorrect = selectedLeft === wordId;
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

  const getItemStyle = (item: PairItem, isLeft: boolean): string => {
    const isSelected = isLeft && item.wordId === selectedLeft;
    if (item.state === 'correct') return 'border-[#2F9E44] bg-[#DCFCE7] text-[#166534] opacity-60 cursor-default';
    if (item.state === 'wrong') return 'border-[#E5484D] bg-[#FFE5E7] text-[#B4232A]';
    if (isSelected) return 'border-primary bg-accent text-foreground';
    return 'border-border bg-card text-foreground hover:bg-muted cursor-pointer';
  };

  if (batchDone) {
    return (
      <div className="flex flex-col items-center gap-6 py-8 text-center">
        <div>
          <p className="text-2xl font-bold text-foreground">
            {BATCH_SIZE}/{BATCH_SIZE}
          </p>
          <p className="text-sm text-muted-foreground mt-1">{t.pairs.roundDone}</p>
        </div>
        <div className="text-sm text-muted-foreground">
          {t.pairs.sessionScore(correct, total)}
        </div>
        <button
          onClick={handleNewBatch}
          className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm"
          data-testid="matching-pairs-next-batch-btn"
        >
          {t.pairs.newRound}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Stats */}
      {total > 0 && (
        <div className="text-sm text-center text-muted-foreground">
          {t.pairs.found(matched, batch.left.length)}
          {' — '}
          {t.session.correctLabel}<strong className="text-foreground">{correct}/{total}</strong>
        </div>
      )}

      <p className="text-xs text-muted-foreground text-center">
        {t.pairs.instructions}
      </p>

      {/* Two-column grid */}
      <div className="grid grid-cols-2 gap-3" data-testid="matching-pairs-grid">
        {/* Left column */}
        <div className="flex flex-col gap-2">
          {batch.left.map(item => (
            <motion.button
              key={item.wordId}
              onClick={() => handleLeftClick(item.wordId)}
              disabled={item.state === 'correct'}
              whileTap={item.state !== 'correct' ? { scale: 0.97 } : {}}
              className={`border-2 rounded-xl px-3 py-3 text-center transition-all text-sm font-medium ${getItemStyle(item, true)}`}
              style={{ fontFamily: "'Noto Sans JP', sans-serif", fontSize: '1.1rem' }}
              data-testid={`matching-left-${item.wordId}`}
            >
              {item.word.japanese}
            </motion.button>
          ))}
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-2">
          {batch.right.map(item => (
            <motion.button
              key={item.wordId + '-right'}
              onClick={() => handleRightClick(item.wordId)}
              disabled={item.state === 'correct'}
              whileTap={item.state !== 'correct' ? { scale: 0.97 } : {}}
              className={`border-2 rounded-xl px-3 py-3 text-center transition-all text-xs font-medium leading-tight ${getItemStyle(item, false)}`}
              data-testid={`matching-right-${item.wordId}`}
            >
              {rightText(item.word, pairMode, locale)}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
