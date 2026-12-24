import { useState, useCallback } from 'react';
import type { KanjiItem } from '../../../types/kanji';
import { recordKanjiAttempt } from '../../../services/progress/progress.local';
import { useKanaQueue } from '../../../hooks/useKanaQueue';
import { Squares } from '../../practice/Ask';
import { FlipCard } from '../../practice/FlipCard';
import { SessionStats } from '../../practice/SessionStats';
import { AnswerBar, NextButton, useFeedbackTitle, type AnswerOutcome } from '../../practice/AnswerBar';
import { useLocale, useStrings } from '../../../contexts/LocaleContext';
import { meaningIn } from '../../../strings/locale';

interface FlashcardsModeProps {
  items: KanjiItem[];
}

const FLIP_DURATION_MS = 350;

export function FlashcardsMode({ items }: FlashcardsModeProps) {
  const { current, sessionCorrect, sessionTotal, sessionAccuracy, registerResult, next } = useKanaQueue(items, 'kanji');
  const [flipped, setFlipped] = useState(false);
  const [result, setResult] = useState<AnswerOutcome | null>(null);
  const t = useStrings();
  const copy = t.kanji.flashcards;
  const p = t.practice;
  const { locale } = useLocale();
  const title = useFeedbackTitle(result, sessionTotal);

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
    return <p className="pg-statement text-(--color-text-secondary)">{t.kanji.session.empty}</p>;
  }

  const example = current.examples?.[0];
  const meaning = meaningIn(current, locale);

  return (
    <div className="grid gap-[18px]">
      <FlipCard
        flipped={flipped}
        onFlip={() => { if (!result) setFlipped(f => !f); }}
        front={<Squares text={current.character} data-testid="kanji-flashcard-character" />}
        hint={copy.clickToReveal}
        back={
          <>
            <strong data-testid="kanji-flashcard-meaning">{meaning}</strong>
            <p lang="ja" className="font-japanese text-[20px]">
              {current.onyomi.length > 0 && <>on: {current.onyomi.join('、')}</>}
              {current.onyomi.length > 0 && current.kunyomi.length > 0 && ' · '}
              {current.kunyomi.length > 0 && <>kun: {current.kunyomi.join('、')}</>}
            </p>
            {example && (
              <p>
                <span lang="ja" className="font-japanese text-[20px]">{example.japanese}</span> ({example.reading}) · {meaningIn(example, locale)}
              </p>
            )}
          </>
        }
        data-testid="kanji-flashcard"
      />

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
          <button type="button" onClick={() => setFlipped(true)} className="pg-btn pg-btn-primary" data-testid="kanji-flashcard-reveal-btn">
            {copy.showAnswer}
          </button>
        )}
      </AnswerBar>

      <SessionStats correct={sessionCorrect} total={sessionTotal} accuracy={sessionAccuracy} />
    </div>
  );
}
