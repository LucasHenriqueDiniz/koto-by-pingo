import { useState, useCallback, useRef } from 'react';
import type { KanaItem } from '../../../types/kana';
import { useKanaTrainer } from '../../../hooks/useKanaTrainer';
import { KanaInput } from '../KanaInput';
import { Ask } from '../../practice/Ask';
import { SessionStats } from '../../practice/SessionStats';
import { MaterialIcon } from '../../ui/MaterialIcon';
import { AnswerBar, NextButton, useFeedbackTitle } from '../../practice/AnswerBar';
import { useStrings } from '../../../contexts/LocaleContext';
import { isSecondTap } from '../../../utils/taps';

interface TypingModeProps {
  items: KanaItem[];
  showRomajiHint?: boolean;
}

export function TypingMode({ items, showRomajiHint = false }: TypingModeProps) {
  const {
    current,
    feedback,
    sessionCorrect,
    sessionTotal,
    sessionAccuracy,
    submit,
    next,
    skip,
  } = useKanaTrainer(items);

  const [inputValue, setInputValue] = useState('');
  const strings = useStrings();
  const t = strings.kana;
  const p = strings.practice;

  const handleSubmit = useCallback(() => {
    if (!inputValue.trim()) return;
    submit(inputValue);
  }, [inputValue, submit]);

  const skippedAt = useRef(-Infinity);

  const handleNext = useCallback(() => {
    // "Próximo" comes up under the finger that tapped "Não sei": a double tap would pass over the answer.
    if (isSecondTap(skippedAt.current)) return;
    setInputValue('');
    next();
  }, [next]);

  const handleSkip = useCallback(() => {
    setInputValue('');
    skippedAt.current = performance.now();
    skip();
  }, [skip]);

  const isSkipped = feedback === 'skipped';
  // "I don't know" is no mistake: the answer comes with neither the red nor the green.
  const outcome = feedback === 'correct' || feedback === 'wrong' ? feedback : null;
  const title = useFeedbackTitle(outcome, sessionTotal);

  if (!current) {
    return <p className="pg-statement text-(--color-text-secondary)">{t.trainer.noItems}</p>;
  }

  return (
    <div className="grid gap-[18px]">
      <Ask
        text={current.character}
        note={showRomajiHint || isSkipped ? current.romaji : undefined}
        answer={current.romaji}
        outcome={outcome}
        data-testid="kana-character-display"
      >
        <div className="grid grid-cols-[minmax(0,1fr)] gap-3">
          <label htmlFor="kana-typing-input" className="pg-options-legend">{t.typing.prompt}</label>
          <div className="pg-field">
            <MaterialIcon name="keyboard" size={22} className="text-(--color-text-secondary) flex-shrink-0" />
            <KanaInput
              value={inputValue}
              onChange={setInputValue}
              onSubmit={handleSubmit}
              disabled={feedback !== 'idle'}
              className="font-hand"
            />
          </div>
          {showRomajiHint && feedback === 'idle' && (
            <p className="sr-only">{t.typing.reading}{current.romaji}</p>
          )}
        </div>
      </Ask>

      <AnswerBar
        outcome={outcome}
        hint={isSkipped ? <strong className="text-foreground">{t.typing.readAs(current.romaji)}</strong> : t.typing.hint}
        title={title}
        message={outcome === 'wrong' ? p.answerWas(current.romaji) : p.correctMessage}
      >
        {feedback !== 'idle' ? (
          <NextButton outcome={outcome} onClick={handleNext} data-testid="kana-next-btn" />
        ) : (
          <>
            <button type="button" onClick={handleSkip} className="pg-btn" data-testid="kana-skip-btn">
              {t.typing.dontKnow}
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!inputValue.trim()}
              className="pg-btn pg-btn-primary"
              data-testid="kana-submit-btn"
            >
              {t.trainer.check}
            </button>
          </>
        )}
      </AnswerBar>

      <SessionStats correct={sessionCorrect} total={sessionTotal} accuracy={sessionAccuracy} />
    </div>
  );
}
