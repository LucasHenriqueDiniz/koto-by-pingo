import type { ReactNode } from 'react';
import { useStrings } from '../../contexts/LocaleContext';
import { Crumbs, type Crumb } from '../ui/Crumbs';
import { Pose } from '../ui/Pose';

interface PracticeLayoutProps {
  /** The question column: the head, the statement, the options and the answer bar. */
  children: ReactNode;
  /** The rail: a `SessionCard` and a `PingoTip`. On a phone it comes after the question. */
  aside?: ReactNode;
  /** The question and each card of the rail on their own sheets, for a page that lies on the desk. */
  paper?: boolean;
}

/**
 * A practice screen laid out like a question of pingoestudos.com: the question in a column and, from
 * 1024px, a rail on the right that stays in view.
 */
export function PracticeLayout({ children, aside, paper }: PracticeLayoutProps) {
  const t = useStrings().practice;
  return (
    <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10">
      <div className="pg-qlayout">
        <div className={`pg-qmain ${paper ? 'k-sheet sc-paper' : ''}`}>{children}</div>
        {aside && (
          <aside className={`pg-aside ${paper ? 'k-sheet sc-paper' : ''}`} aria-label={t.asideLabel}>
            {aside}
          </aside>
        )}
      </div>
    </div>
  );
}

interface PracticeHeadProps {
  /** Shown from 1024px; on a phone the session bar stands for them. */
  crumbs?: Crumb[];
  title: string;
  /** A quieter line under the title. */
  topic?: string;
  /** What else the session is, after the topic. From 1024px: on a phone there is room for one line. */
  notes?: string[];
}

/** The top of the question column: crumbs, the title and its topic. */
export function PracticeHead({ crumbs, title, topic, notes }: PracticeHeadProps) {
  return (
    <div className="grid gap-3">
      {crumbs && crumbs.length > 0 && <Crumbs crumbs={crumbs} className="max-lg:hidden" />}
      <h1 className="pg-qtitle">
        {title}
        {topic && (
          <span className="pg-qtitle-topic">
            {topic}
            {notes && <span className="max-lg:hidden"> · {notes.join(' · ')}</span>}
          </span>
        )}
      </h1>
    </div>
  );
}

interface SessionCardProps {
  heading: string;
  label?: string;
  progress?: { current: number; total: number };
  /** The card's buttons: the settings, the way out. */
  children?: ReactNode;
}

/** The top of the rail: what the session is and what it can do. */
export function SessionCard({ heading, label, progress, children }: SessionCardProps) {
  return (
    <section className="pg-progress-card max-lg:hidden" data-testid="session-card">
      <div className="pg-progress-head">
        <strong>{heading}</strong>
        {label && <span>{label}</span>}
      </div>
      {progress && (
        <div className="pg-progress" aria-hidden="true">
          <span style={{ width: `${Math.round((progress.current / Math.max(progress.total, 1)) * 100)}%` }} />
        </div>
      )}
      {children && <div className="pg-prevnext">{children}</div>}
    </section>
  );
}

/** "Dica do Pingo": the mascot and one short tip. */
export function PingoTip({ children }: { children: ReactNode }) {
  const t = useStrings().practice;
  return (
    <div className="pg-tip" data-testid="pingo-tip">
      <Pose pose="happy" />
      <div>
        <p className="pg-tip-title">{t.tipTitle}</p>
        <p className="pg-tip-text">{children}</p>
      </div>
    </div>
  );
}
