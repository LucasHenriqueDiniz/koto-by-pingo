import { useState, useCallback, useEffect } from 'react';
import type { KanaItem } from '../../../types/kana';
import { useKanaTrainer } from '../../../hooks/useKanaTrainer';
import { KanaInput } from '../KanaInput';
import { SessionStats } from '../../practice/SessionStats';
import { MaterialIcon } from '../../ui/MaterialIcon';
import { AnswerBar, NextButton, useFeedbackTitle } from '../../practice/AnswerBar';
import { useStrings } from '../../../contexts/LocaleContext';

interface TypingModeProps {
  items: KanaItem[];
  showRomajiHint?: boolean;
}

/** The kana's colour after the check: the family's green or red ink. */
const KANA_COLOR = {
  idle: undefined,
  correct: 'var(--pg-green-ink)',
  wrong: 'var(--pg-red-ink)',
} as const;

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
    endSession,
  } = useKanaTrainer(items);

  const [inputValue, setInputValue] = useState('');
  const strings = useStrings();
  const t = strings.kana;
  const p = strings.practice;

  useEffect(() => () => endSession(), [endSession]);

  const handleSubmit = useCallback(() => {
    if (!inputValue.trim()) return;
    submit(inputValue);
  }, [inputValue, submit]);

  const handleNext = useCallback(() => {
    setInputValue('');
    next();
  }, [next]);

  const handleSkip = useCallback(() => {
    setInputValue('');
    skip();
  }, [skip]);

  const outcome = feedback === 'idle' ? null : feedback;
  const title = useFeedbackTitle(outcome, sessionTotal);

  if (!current) {
    return <p className="pg-statement text-center text-[--color-text-secondary]">{t.trainer.noItems}</p>;
  }

  return (
    <div className="grid gap-[18px]">
      <div className="pg-statement grid place-items-center gap-3 py-6 lg:py-8">
        <span
          key={current.id}
          lang="ja"
          className="font-japanese select-none leading-none text-[6.5rem] sm:text-[8rem] transition-colors animate-in fade-in zoom-in-95 duration-200"
          style={{ color: KANA_COLOR[feedback] }}
          data-testid="kana-character-display"
        >
          {current.character}
        </span>
        {showRomajiHint && feedback === 'idle' && (
          <p className="text-sm font-bold text-[--color-text-secondary]">
            {t.typing.reading}<span className="font-mono text-foreground">{current.romaji}</span>
          </p>
        )}
      </div>

      <div className="grid gap-3">
        <label htmlFor="kana-typing-input" className="pg-options-legend">{t.typing.prompt}</label>
        <div className="pg-field">
          <MaterialIcon name="keyboard" size={22} className="text-[--color-text-secondary] flex-shrink-0" />
          <KanaInput
            value={inputValue}
            onChange={setInputValue}
            onSubmit={handleSubmit}
            disabled={feedback !== 'idle'}
            className="font-mono"
          />
        </div>
      </div>

      <AnswerBar
        outcome={outcome}
        hint={t.typing.hint}
        title={title}
        message={outcome === 'wrong' ? p.answerWas(current.romaji) : p.correctMessage}
      >
        {outcome ? (
          <NextButton outcome={outcome} onClick={handleNext} data-testid="kana-next-btn" />
        ) : (
          <>
            <button type="button" onClick={handleSkip} className="pg-btn pg-btn-ghost" data-testid="kana-skip-btn">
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
