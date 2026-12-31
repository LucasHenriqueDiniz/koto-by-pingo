import { useEffect, useRef, type ReactNode } from 'react';
import { MaterialIcon } from '../ui/MaterialIcon';
import { useStrings } from '../../contexts/LocaleContext';
import { Sticker, preloadFeedbackStickers } from './Sticker';
import { holdSecondTap, isSecondTap } from '../../utils/taps';

export type AnswerOutcome = 'correct' | 'wrong';

interface AnswerBarProps {
  /** The answer's result once checked; `null` while the learner is still answering. */
  outcome: AnswerOutcome | null;
  /** What the bar says before the answer ("Toque na resposta certa."). */
  hint?: ReactNode;
  /** The feedback's title; `feedbackTitle()` picks one of the family's. */
  title?: string;
  /** The line under the title: the right answer after a miss, an encouragement after a hit. */
  message?: ReactNode;
  /** The buttons on the right: "Verificar" before, "Próximo" after. */
  children?: ReactNode;
}

/**
 * The bar under the answers, as on a question of pingoestudos.com: a hint and the action while the
 * learner answers, then Pingo with the verdict in green or red. It sticks to the bottom of the screen
 * (index.css, `.pg-answer-bar`); its container must leave it room at the sides (`--pg-gutter`).
 * Its buttons take each other's place, and the tabs take theirs when the drill ends: a double tap on one is one tap.
 */
export function AnswerBar({ outcome, hint, title, message, children }: AnswerBarProps) {
  useEffect(() => {
    preloadFeedbackStickers();
  }, []);

  return (
    <div className="pg-answer-bar" data-state={outcome ?? undefined} data-testid="answer-bar">
      <div className="pg-answer-inner">
        <div className="pg-answer-status" role="status">
          {outcome ? (
            <div className="pg-feedback">
              <span aria-hidden="true" className="pg-feedback-art">
                <Sticker pose={outcome === 'correct' ? 'celebrate' : 'crying'} eager />
                <span className="pg-feedback-badge">
                  <MaterialIcon name={outcome === 'correct' ? 'check' : 'close'} size={16} weight={700} />
                </span>
              </span>
              <div className="min-w-0">
                {title && <p className="pg-feedback-title">{title}</p>}
                {message && <p className="pg-feedback-message">{message}</p>}
              </div>
            </div>
          ) : (
            hint && <p className="pg-answer-hint">{hint}</p>
          )}
        </div>
        {children && <div className="pg-answer-actions" onClickCapture={event => holdSecondTap(event.nativeEvent)}>{children}</div>}
      </div>
    </div>
  );
}

/** The feedback's title for an answer; `seed` (the question's number) varies it from one to the next. */
export function useFeedbackTitle(outcome: AnswerOutcome | null, seed: number): string {
  const t = useStrings().practice;
  if (!outcome) return '';
  const titles = outcome === 'correct' ? t.correctTitles : t.wrongTitles;
  return titles[Math.abs(seed) % titles.length];
}

interface NextButtonProps {
  outcome: AnswerOutcome | null;
  onClick: () => void;
  label?: string;
  'data-testid'?: string;
}

/**
 * "Próximo" after a check: green after a hit, red after a miss, focused so Enter moves on. A tap right after it comes up
 * was meant for the option before it. Enter (`detail` 0) does not wait: it is how a typed answer goes on.
 */
export function NextButton({ outcome, onClick, label, ...props }: NextButtonProps) {
  const t = useStrings().practice;
  const tone = outcome === 'wrong' ? 'pg-btn-danger' : outcome === 'correct' ? 'pg-btn-success' : 'pg-btn-primary';
  const shownAt = useRef(performance.now());
  return (
    <button type="button" onClick={event => { if (event.detail === 0 || !isSecondTap(shownAt.current)) onClick(); }} autoFocus className={`pg-btn ${tone}`} data-testid={props['data-testid']}>
      {label ?? t.next}
      <MaterialIcon name="arrow_forward" size={20} />
    </button>
  );
}
