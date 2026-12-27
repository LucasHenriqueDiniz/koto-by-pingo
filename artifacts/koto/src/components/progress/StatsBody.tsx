import { useState, type ReactNode } from 'react';
import { Link } from 'wouter';
import { NumberNotes, Sheet } from '../kit';
import { MaterialIcon } from '../ui/MaterialIcon';
import type { Figure } from '../ui/Figures';
import { ProgressBar } from '../ui/ProgressBar';
import { accuracyTone } from '../../constants/tones';
import { useStrings } from '../../contexts/LocaleContext';
import { usePlatform } from '../../contexts/PlatformContext';

interface AccuracyRow {
  id: string;
  label: string;
  attempts: number;
  correct: number;
  accuracy: number;
}

interface StatsBodyProps {
  figures: Figure[];
  accuracy: { title: string; rows: AccuracyRow[]; noData: string };
  /** What goes wrong most, as squares, beside the bars. */
  weak: { title: string; empty: string; link: string; href: string; squares: ReactNode; count: number };
}

/** The numbers of a hub's statistics page: the totals, how often each group is right, and what to go back to. */
export function StatsBody({ figures, accuracy, weak }: StatsBodyProps) {
  return (
    <>
      <NumberNotes items={figures} />
      <div className="k-pair items-start">
        <Sheet as="section" tape="gold" className="grid gap-4">
          <h2 className="pg-section-title">{accuracy.title}</h2>
          <div className="grid gap-5">
            {accuracy.rows.map(row => (
              <div key={row.id} className="grid gap-1.5">
                <div className="flex justify-between gap-3">
                  <span className="font-bold">{row.label}</span>
                  <span className="text-(--color-text-secondary) tabular-nums">
                    {row.attempts > 0 ? `${row.correct}/${row.attempts} — ${row.accuracy}%` : accuracy.noData}
                  </span>
                </div>
                <ProgressBar value={row.accuracy} tone={accuracyTone(row.accuracy)} label={row.label} />
              </div>
            ))}
          </div>
        </Sheet>

        <Sheet as="section" tape="red" className="grid gap-4 justify-items-start">
          <h2 className="pg-section-title">{weak.title}</h2>
          {weak.count > 0 ? weak.squares : <p className="text-(--color-text-secondary)">{weak.empty}</p>}
          <Link href={weak.href} className="pg-btn">{weak.link}</Link>
        </Sheet>
      </div>
    </>
  );
}

interface ResetRowProps {
  title: string;
  text: string;
  reset: string;
  confirm: string;
  cancel: string;
  onReset: () => void;
  testIdPrefix: 'reset-kana-progress' | 'reset-kanji-progress';
}

/** Throws the area's history away; the second press confirms it. */
export function ResetRow({ title, text, reset, confirm, cancel, onReset, testIdPrefix }: ResetRowProps) {
  const { isAuthenticated } = usePlatform().accounts.useCurrentUser();
  const { accountToo } = useStrings().app.progress.reset;
  const [asking, setAsking] = useState(false);
  return (
    <Sheet as="section" className="flex items-center justify-between flex-wrap gap-x-10 gap-y-4">
      <div className="min-w-0">
        <h2 className="text-[17px]! tracking-normal!">{title}</h2>
        <p className="text-(--color-text-secondary)">{text}{isAuthenticated && ` ${accountToo}`}</p>
      </div>
      <div className="flex items-center gap-2.5">
        {asking && (
          <button type="button" onClick={() => setAsking(false)} className="pg-btn pg-btn-small" data-testid={`cancel-${testIdPrefix}-btn`}>
            {cancel}
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            if (asking) onReset();
            setAsking(!asking);
          }}
          className={`pg-btn pg-btn-small ${asking ? 'pg-btn-danger' : ''}`}
          data-testid={`${testIdPrefix}-btn`}
        >
          <MaterialIcon name="restart_alt" size={18} />
          {asking ? confirm : reset}
        </button>
      </div>
    </Sheet>
  );
}
