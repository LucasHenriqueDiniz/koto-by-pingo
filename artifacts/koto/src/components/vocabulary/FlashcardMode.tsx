import { useState, useCallback } from 'react';
import type { VocabularyWord } from '../../types/vocabulary';
import { recordWordAttempt } from '../../services/progress/progress.local';
import { useQuestionInView } from '../../hooks/useTopOf';
import { shuffle } from '../../utils/scoring';
import { categoryLabel } from '../../data/vocabulary';
import { AnswerBar } from '../practice/AnswerBar';
import { Squares } from '../practice/Ask';
import { FlipCard } from '../practice/FlipCard';
import { SessionStats } from '../practice/SessionStats';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { meaningIn } from '../../strings/locale';

interface FlashcardModeProps {
  words: VocabularyWord[];
  onAttempt?: (correct: boolean) => void;
}

export function FlashcardMode({ words, onAttempt }: FlashcardModeProps) {
  const t = useStrings().vocabulary;
  const { locale } = useLocale();
  const [queue] = useState(() => shuffle([...words]));
  const [index, setIndex] = useState(0);
  useQuestionInView(index);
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
      <FlipCard
        flipped={flipped}
        onFlip={() => setFlipped(f => !f)}
        front={
          <>
            <Squares text={current.japanese} data-testid="flashcard-japanese" />
            {current.japanese !== current.kana && <p lang="ja" className="font-japanese text-[21px] text-(--color-text-secondary)">{current.kana}</p>}
          </>
        }
        hint={t.session.revealHint}
        back={
          <>
            <strong data-testid="flashcard-meaning">{meaningIn(current, locale)}</strong>
            <p className="font-hand text-[22px]">{current.romaji}</p>
            {/* The category shows lowercase, as the stored pt-BR values always did. */}
            <p className="text-(--color-text-secondary)">
              {categoryLabel(t.categories, current.category).toLocaleLowerCase(locale)} · {current.level}
            </p>
          </>
        }
        data-testid="flashcard"
      />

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
          <button type="button" onClick={() => setFlipped(true)} className="pg-btn pg-btn-primary" data-testid="flashcard-reveal-btn">
            {t.session.showAnswer}
          </button>
        )}
      </AnswerBar>

      <SessionStats correct={correct} total={total} accuracy={total > 0 ? Math.round((correct / total) * 100) : 0} />
    </div>
  );
}
