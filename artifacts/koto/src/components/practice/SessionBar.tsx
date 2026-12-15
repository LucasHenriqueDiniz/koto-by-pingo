import type { ReactNode } from 'react';
import { Link } from 'wouter';
import { MaterialIcon } from '../ui/MaterialIcon';
import { useStrings } from '../../contexts/LocaleContext';

interface SessionBarProps {
  /** Where the X leads: a page, or a callback for a session inside a page (the vocabulary modes). */
  exit: { href: string } | { onClick: () => void };
  /** How far along a session with an end is: a bar and "3/10". */
  progress?: { current: number; total: number };
  /** For a session with no end: what is being trained, on two lines. */
  title?: string;
  subtitle?: string;
  /** A button on the right, such as the settings. */
  action?: ReactNode;
}

/**
 * A focused session's bar on a phone, in place of the brand bar (`useRegisterActiveSession` with
 * `focus`): the X out, then the progress or what is being trained. Hidden from 1024px, where the
 * rail beside the question has the same.
 */
export function SessionBar({ exit, progress, title, subtitle, action }: SessionBarProps) {
  const t = useStrings().practice;
  const close = <MaterialIcon name="close" size={26} />;

  return (
    <div className="pg-lessonbar" data-testid="session-bar">
      {'href' in exit ? (
        <Link href={exit.href} aria-label={t.close} className="pg-lesson-close" data-testid="session-bar-exit">
          {close}
        </Link>
      ) : (
        <button type="button" onClick={exit.onClick} aria-label={t.close} className="pg-lesson-close" data-testid="session-bar-exit">
          {close}
        </button>
      )}
      {progress ? (
        <>
          <div
            className="pg-progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={progress.total}
            aria-valuenow={progress.current}
          >
            <span style={{ width: `${Math.round((progress.current / Math.max(progress.total, 1)) * 100)}%` }} />
          </div>
          <span aria-hidden="true" className="pg-lesson-count">
            {progress.current}/{progress.total}
          </span>
        </>
      ) : (
        <div className="pg-lesson-title">
          {title && <strong>{title}</strong>}
          {subtitle && <span>{subtitle}</span>}
        </div>
      )}
      {action}
    </div>
  );
}
