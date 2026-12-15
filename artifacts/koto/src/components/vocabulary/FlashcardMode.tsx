import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import type { VocabularyWord } from '../../types/vocabulary';
import { recordWordAttempt } from '../../services/progress/progress.local';
import { shuffle } from '../../utils/scoring';
import { categoryLabel } from '../../data/vocabulary';
import { AnswerBar } from '../practice/AnswerBar';
import { SessionStats } from '../practice/SessionStats';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { meaningIn } from '../../strings/locale';

interface FlashcardModeProps {
  words: VocabularyWord[];
  onAttempt?: (correct: boolean) => void;
}

/** A face of the card: the family's statement card, with a flat shadow so it reads as something to tap. */
const FACE = 'w-full h-60 sm:h-64 flex flex-col items-center justify-center rounded-[24px] border-2 px-6 text-center';

export function FlashcardMode({ words, onAttempt }: FlashcardModeProps) {
  const t = useStrings().vocabulary;
  const { locale } = useLocale();
  const [queue] = useState(() => shuffle([...words]));
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);

  const current = queue[index % queue.length];

  const handleResult = useCallback((isCorrect: boolean) => {
    recordWordAttempt({
      wordId: current.id,
      correct: isCorrect,
      weakReason: isCorrect ? undefined : 'meaning',
      mode: 'flashcards',
    });
    setTotal(t => t + 1);
    if (isCorrect) setCorrect(c => c + 1);
    onAttempt?.(isCorrect);
    setFlipped(false);
    setTimeout(() => setIndex(i => i + 1), 100);
  }, [current, onAttempt]);

  if (!current) return null;

  return (
    <div className="grid gap-[18px]">
      <div
        className="w-full max-w-md mx-auto cursor-pointer"
        style={{ perspective: '1000px' }}
        onClick={() => setFlipped(f => !f)}
        data-testid="flashcard"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          style={{ transformStyle: 'preserve-3d', position: 'relative' }}
        >
          <div
            className={`${FACE} border-pg-line-2 bg-[var(--pg-surface)] shadow-[0_5px_0_var(--pg-line-2)]`}
            style={{ backfaceVisibility: 'hidden' }}
          >
            <span lang="ja" className="font-japanese text-6xl select-none leading-tight" data-testid="flashcard-japanese">
              {current.japanese}
            </span>
            {current.japanese !== current.kana && (
              <span lang="ja" className="font-japanese text-xl font-bold text-(--color-text-secondary) mt-2 select-none">
                {current.kana}
              </span>
            )}
            <p className="text-sm font-bold text-(--color-text-secondary) mt-5">{t.session.revealHint}</p>
          </div>

          <div
            className={`${FACE} gap-1.5 border-pg-sky-line bg-pg-sky-wash shadow-[0_5px_0_var(--pg-sky-line)] absolute inset-0`}
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <span className="text-3xl font-black text-pg-sky-ink" data-testid="flashcard-meaning">
              {meaningIn(current, locale)}
            </span>
            <span className="text-[15px] font-bold font-mono text-foreground">{current.romaji}</span>
            {/* The category shows lowercase, as the stored pt-BR values always did. */}
            <span className="text-sm font-bold text-(--color-text-secondary)">
              {categoryLabel(t.categories, current.category).toLocaleLowerCase(locale)} · {current.level}
            </span>
          </div>
        </motion.div>
      </div>

      <AnswerBar outcome={null} hint={flipped ? t.session.backHint : t.session.frontHint}>
        {flipped ? (
          <>
            <button type="button" onClick={() => handleResult(false)} className="pg-btn pg-btn-danger" data-testid="flashcard-wrong-btn">
              {t.session.missedIt}
            </button>
            <button type="button" onClick={() => handleResult(true)} className="pg-btn pg-btn-success" data-testid="flashcard-correct-btn">
              {t.session.gotIt}
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setFlipped(true)} className="pg-btn pg-btn-sky" data-testid="flashcard-reveal-btn">
            {t.session.showAnswer}
          </button>
        )}
      </AnswerBar>

      <SessionStats correct={correct} total={total} accuracy={total > 0 ? Math.round((correct / total) * 100) : 0} />
    </div>
  );
}
