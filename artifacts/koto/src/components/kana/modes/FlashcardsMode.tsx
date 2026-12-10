import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { KanaItem } from '../../../types/kana';
import { recordKanaAttempt } from '../../../services/progress/progress.local';
import { useKanaQueue } from '../../../hooks/useKanaQueue';
import { KanaStats } from '../KanaStats';
import { useLocale, useStrings } from '../../../contexts/LocaleContext';
import { meaningIn } from '../../../strings/locale';

interface FlashcardsModeProps {
  items: KanaItem[];
}

const FLIP_DURATION_MS = 350;

export function FlashcardsMode({ items }: FlashcardsModeProps) {
  const { current, sessionCorrect, sessionTotal, sessionAccuracy, registerResult, next, endSession } = useKanaQueue(items);
  const [flipped, setFlipped] = useState(false);
  const [answered, setAnswered] = useState(false);
  const t = useStrings().kana;
  const { locale } = useLocale();

  useEffect(() => () => endSession(), [endSession]);

  const handleResult = useCallback((correct: boolean) => {
    if (!current) return;
    recordKanaAttempt(current.id, correct, { mode: 'flashcards', group: current.group });
    registerResult(correct);
    setAnswered(true);
  }, [current, registerResult]);

  const handleNext = useCallback(() => {
    setFlipped(false);
    setAnswered(false);
    setTimeout(next, FLIP_DURATION_MS);
  }, [next]);

  if (!current) {
    return (
      <div className="text-center py-8 text-muted-foreground text-sm">
        {t.trainer.noItems}
      </div>
    );
  }

  const example = current.examples?.[0];

  return (
    <div className="flex flex-col items-center gap-5 w-full max-w-sm mx-auto">
      <div
        className="w-full cursor-pointer"
        style={{ perspective: '1000px' }}
        onClick={() => { if (!answered) setFlipped(f => !f); }}
        data-testid="kana-flashcard"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          style={{ transformStyle: 'preserve-3d', position: 'relative' }}
        >
          {/* Front */}
          <div
            className="w-full h-52 flex flex-col items-center justify-center rounded-2xl border-2 border-border bg-card shadow-sm px-6"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <span
              className="text-7xl font-medium select-none"
              style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
              data-testid="kana-flashcard-character"
            >
              {current.character}
            </span>
            <p className="text-xs text-muted-foreground mt-4">{t.flashcards.tapToReveal}</p>
          </div>

          {/* Back */}
          <div
            className="w-full h-52 flex flex-col items-center justify-center rounded-2xl border-2 border-primary/30 bg-accent shadow-sm px-6 absolute inset-0 text-center"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <span className="text-3xl font-bold text-foreground font-mono" data-testid="kana-flashcard-romaji">
              {current.romaji}
            </span>
            {example && (
              <p className="text-sm text-muted-foreground mt-3">
                <span style={{ fontFamily: "'Noto Sans JP', sans-serif" }}>{example.word}</span>
                {' '}({example.reading}) — {meaningIn(example, locale)}
              </p>
            )}
          </div>
        </motion.div>
      </div>

      {answered ? (
        <button
          onClick={handleNext}
          autoFocus
          className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold"
          data-testid="kana-flashcard-next-btn"
        >
          {t.trainer.next}
        </button>
      ) : flipped ? (
        <div className="flex gap-2 w-full">
          <button
            onClick={() => handleResult(false)}
            className="flex-1 py-3 rounded-xl border-2 border-[#E5484D] text-[#B4232A] bg-[#FFE5E7] text-sm font-semibold"
            data-testid="kana-flashcard-wrong-btn"
          >
            {t.flashcards.missedIt}
          </button>
          <button
            onClick={() => handleResult(true)}
            className="flex-1 py-3 rounded-xl border-2 border-[#2F9E44] text-[#166534] bg-[#DCFCE7] text-sm font-semibold"
            data-testid="kana-flashcard-correct-btn"
          >
            {t.flashcards.gotIt}
          </button>
        </div>
      ) : (
        <button
          onClick={() => setFlipped(true)}
          className="w-full py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold"
          data-testid="kana-flashcard-reveal-btn"
        >
          {t.flashcards.reveal}
        </button>
      )}

      <KanaStats correct={sessionCorrect} total={sessionTotal} accuracy={sessionAccuracy} />
    </div>
  );
}
