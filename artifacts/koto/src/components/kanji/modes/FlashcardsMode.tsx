import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { KanjiItem } from '../../../types/kanji';
import { recordKanjiAttempt } from '../../../services/progress/progress.local';
import { useKanaQueue } from '../../../hooks/useKanaQueue';
import { SessionStats } from '../../practice/SessionStats';
import { AnswerBar, NextButton, useFeedbackTitle, type AnswerOutcome } from '../../practice/AnswerBar';
import { useLocale, useStrings } from '../../../contexts/LocaleContext';
import { meaningIn } from '../../../strings/locale';

interface FlashcardsModeProps {
  items: KanjiItem[];
}

const FLIP_DURATION_MS = 350;

/** A face of the card: the family's statement card, with a flat shadow so it reads as something to tap. */
const FACE = 'w-full h-60 sm:h-64 flex flex-col items-center justify-center rounded-[24px] border-2 px-6 text-center';

export function FlashcardsMode({ items }: FlashcardsModeProps) {
  const { current, sessionCorrect, sessionTotal, sessionAccuracy, registerResult, next, endSession } = useKanaQueue(items);
  const [flipped, setFlipped] = useState(false);
  const [result, setResult] = useState<AnswerOutcome | null>(null);
  const t = useStrings();
  const copy = t.kanji.flashcards;
  const p = t.practice;
  const { locale } = useLocale();
  const title = useFeedbackTitle(result, sessionTotal);

  useEffect(() => () => endSession('kanji'), [endSession]);

  const handleResult = useCallback((correct: boolean) => {
    if (!current) return;
    recordKanjiAttempt(current.id, correct, { mode: 'flashcards', jlptLevel: current.jlptLevel });
    registerResult(correct);
    setResult(correct ? 'correct' : 'wrong');
  }, [current, registerResult]);

  const handleNext = useCallback(() => {
    setFlipped(false);
    setResult(null);
    setTimeout(next, FLIP_DURATION_MS);
  }, [next]);

  if (!current) {
    return <p className="pg-statement text-center text-(--color-text-secondary)">{t.kanji.session.empty}</p>;
  }

  const example = current.examples?.[0];
  const meaning = meaningIn(current, locale);

  return (
    <div className="grid gap-[18px]">
      <div
        className="w-full max-w-md mx-auto cursor-pointer"
        style={{ perspective: '1000px' }}
        onClick={() => { if (!result) setFlipped(f => !f); }}
        data-testid="kanji-flashcard"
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
            <span lang="ja" className="font-japanese text-8xl select-none leading-none" data-testid="kanji-flashcard-character">
              {current.character}
            </span>
            <p className="text-sm font-bold text-(--color-text-secondary) mt-5">{copy.clickToReveal}</p>
          </div>

          <div
            className={`${FACE} gap-1.5 border-pg-sky-line bg-pg-sky-wash shadow-[0_5px_0_var(--pg-sky-line)] absolute inset-0`}
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <span className="text-3xl font-black text-pg-sky-ink" data-testid="kanji-flashcard-meaning">
              {meaning}
            </span>
            <p lang="ja" className="text-[15px] font-bold text-foreground font-japanese">
              {current.onyomi.length > 0 && <>on: {current.onyomi.join('、')}</>}
              {current.onyomi.length > 0 && current.kunyomi.length > 0 && ' · '}
              {current.kunyomi.length > 0 && <>kun: {current.kunyomi.join('、')}</>}
            </p>
            {example && (
              <p className="text-sm font-bold text-(--color-text-secondary) mt-1">
                <span lang="ja" className="font-japanese text-foreground">{example.japanese}</span>
                {' '}({example.reading}) · {meaningIn(example, locale)}
              </p>
            )}
          </div>
        </motion.div>
      </div>

      <AnswerBar
        outcome={result}
        hint={flipped ? copy.backHint : copy.frontHint}
        title={title}
        message={result === 'wrong' ? p.answerWas(meaning) : p.correctMessage}
      >
        {result ? (
          <NextButton outcome={result} onClick={handleNext} data-testid="kanji-flashcard-next-btn" />
        ) : flipped ? (
          <>
            <button type="button" onClick={() => handleResult(false)} className="pg-btn pg-btn-danger" data-testid="kanji-flashcard-wrong-btn">
              {copy.missed}
            </button>
            <button type="button" onClick={() => handleResult(true)} className="pg-btn pg-btn-success" data-testid="kanji-flashcard-correct-btn">
              {copy.gotIt}
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setFlipped(true)} className="pg-btn pg-btn-sky" data-testid="kanji-flashcard-reveal-btn">
            {copy.showAnswer}
          </button>
        )}
      </AnswerBar>

      <SessionStats correct={sessionCorrect} total={sessionTotal} accuracy={sessionAccuracy} />
    </div>
  );
}
