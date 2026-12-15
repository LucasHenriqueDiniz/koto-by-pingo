import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { KanaItem } from '../../../types/kana';
import { recordKanaAttempt } from '../../../services/progress/progress.local';
import { useKanaQueue } from '../../../hooks/useKanaQueue';
import { SessionStats } from '../../practice/SessionStats';
import { AnswerBar, NextButton, useFeedbackTitle, type AnswerOutcome } from '../../practice/AnswerBar';
import { useLocale, useStrings } from '../../../contexts/LocaleContext';
import { meaningIn } from '../../../strings/locale';

interface FlashcardsModeProps {
  items: KanaItem[];
}

const FLIP_DURATION_MS = 350;

/** A face of the card: the family's statement card, with a flat shadow so it reads as something to tap. */
const FACE = 'w-full h-56 sm:h-64 flex flex-col items-center justify-center rounded-[24px] border-2 px-6 text-center';

export function FlashcardsMode({ items }: FlashcardsModeProps) {
  const { current, sessionCorrect, sessionTotal, sessionAccuracy, registerResult, next, endSession } = useKanaQueue(items);
  const [flipped, setFlipped] = useState(false);
  const [result, setResult] = useState<AnswerOutcome | null>(null);
  const strings = useStrings();
  const t = strings.kana;
  const p = strings.practice;
  const { locale } = useLocale();
  const title = useFeedbackTitle(result, sessionTotal);

  useEffect(() => () => endSession(), [endSession]);

  const handleResult = useCallback((correct: boolean) => {
    if (!current) return;
    recordKanaAttempt(current.id, correct, { mode: 'flashcards', group: current.group });
    registerResult(correct);
    setResult(correct ? 'correct' : 'wrong');
  }, [current, registerResult]);

  const handleNext = useCallback(() => {
    setFlipped(false);
    setResult(null);
    setTimeout(next, FLIP_DURATION_MS);
  }, [next]);

  if (!current) {
    return <p className="pg-statement text-center text-(--color-text-secondary)">{t.trainer.noItems}</p>;
  }

  const example = current.examples?.[0];

  return (
    <div className="grid gap-[18px]">
      <div
        className="w-full max-w-md mx-auto cursor-pointer"
        style={{ perspective: '1000px' }}
        onClick={() => { if (!result) setFlipped(f => !f); }}
        data-testid="kana-flashcard"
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
            <span lang="ja" className="font-japanese text-8xl select-none leading-none" data-testid="kana-flashcard-character">
              {current.character}
            </span>
            <p className="text-sm font-bold text-(--color-text-secondary) mt-5">{t.flashcards.tapToReveal}</p>
          </div>

          <div
            className={`${FACE} border-pg-sky-line bg-pg-sky-wash shadow-[0_5px_0_var(--pg-sky-line)] absolute inset-0`}
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <span className="text-4xl font-black text-pg-sky-ink font-mono" data-testid="kana-flashcard-romaji">
              {current.romaji}
            </span>
            {example && (
              <p className="text-[15px] font-bold text-foreground mt-3">
                <span lang="ja" className="font-japanese">{example.word}</span>
                {' '}({example.reading}) · {meaningIn(example, locale)}
              </p>
            )}
          </div>
        </motion.div>
      </div>

      <AnswerBar
        outcome={result}
        hint={flipped ? t.flashcards.backHint : t.flashcards.frontHint}
        title={title}
        message={result === 'wrong' ? p.answerWas(current.romaji) : p.correctMessage}
      >
        {result ? (
          <NextButton outcome={result} onClick={handleNext} data-testid="kana-flashcard-next-btn" />
        ) : flipped ? (
          <>
            <button type="button" onClick={() => handleResult(false)} className="pg-btn pg-btn-danger" data-testid="kana-flashcard-wrong-btn">
              {t.flashcards.missedIt}
            </button>
            <button type="button" onClick={() => handleResult(true)} className="pg-btn pg-btn-success" data-testid="kana-flashcard-correct-btn">
              {t.flashcards.gotIt}
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setFlipped(true)} className="pg-btn pg-btn-sky" data-testid="kana-flashcard-reveal-btn">
            {t.flashcards.reveal}
          </button>
        )}
      </AnswerBar>

      <SessionStats correct={sessionCorrect} total={sessionTotal} accuracy={sessionAccuracy} />
    </div>
  );
}
