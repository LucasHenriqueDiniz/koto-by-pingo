import { useState, useCallback } from 'react';
import type { KanaItem } from '../../../types/kana';
import { recordKanaAttempt } from '../../../services/progress/progress.local';
import { useKanaQueue } from '../../../hooks/useKanaQueue';
import { Squares } from '../../practice/Ask';
import { FlipCard } from '../../practice/FlipCard';
import { SessionStats } from '../../practice/SessionStats';
import { AnswerBar, NextButton, useFeedbackTitle, type AnswerOutcome } from '../../practice/AnswerBar';
import { useLocale, useStrings } from '../../../contexts/LocaleContext';
import { meaningIn } from '../../../strings/locale';

interface FlashcardsModeProps {
  items: KanaItem[];
}

const FLIP_DURATION_MS = 350;

export function FlashcardsMode({ items }: FlashcardsModeProps) {
  const { current, sessionCorrect, sessionTotal, sessionAccuracy, registerResult, next } = useKanaQueue(items);
  const [flipped, setFlipped] = useState(false);
  const [result, setResult] = useState<AnswerOutcome | null>(null);
  const strings = useStrings();
  const t = strings.kana;
  const p = strings.practice;
  const { locale } = useLocale();
  const title = useFeedbackTitle(result, sessionTotal);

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
    return <p className="pg-statement text-(--color-text-secondary)">{t.trainer.noItems}</p>;
  }

  const example = current.examples?.[0];

  return (
    <div className="grid gap-[18px]">
      <FlipCard
        flipped={flipped}
        onFlip={() => { if (!result) setFlipped(f => !f); }}
        front={<Squares text={current.character} data-testid="kana-flashcard-character" />}
        hint={t.flashcards.tapToReveal}
        back={
          <>
            <strong className="font-hand text-[56px]" data-testid="kana-flashcard-romaji">{current.romaji}</strong>
            {example && (
              <p>
                <span lang="ja" className="font-japanese text-[22px]">{example.word}</span> ({example.reading}) · {meaningIn(example, locale)}
              </p>
            )}
          </>
        }
        data-testid="kana-flashcard"
      />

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
          <button type="button" onClick={() => setFlipped(true)} className="pg-btn pg-btn-primary" data-testid="kana-flashcard-reveal-btn">
            {t.flashcards.reveal}
          </button>
        )}
      </AnswerBar>

      <SessionStats correct={sessionCorrect} total={sessionTotal} accuracy={sessionAccuracy} />
    </div>
  );
}
