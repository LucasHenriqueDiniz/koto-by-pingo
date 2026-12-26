import { useId } from 'react';
import { Link, useLocation } from 'wouter';
import { useStudyStreak } from '../../hooks/useStudyStreak';
import { useStrings } from '../../contexts/LocaleContext';

/** The streak: none, one that waits for today's answer, or one with today in it. */
type FlameState = 'out' | 'waiting' | 'lit';

const INK = '#141829';
const BODY = 'M50 6C62 22 88 40 88 72C88 98 71 114 50 114C29 114 12 98 12 72C12 56 20 46 27 38C29 48 34 52 40 52C38 36 42 20 50 6Z';
const CORE = 'M51 52C58 62 72 70 72 87C72 101 62 108 50 108C38 108 29 100 29 88C29 78 35 72 39 67C41 72 44 74 47 74C46 66 47 58 51 52Z';

/** The family's flame, as on pingoestudos.com (`flame.web.tsx` in the `concursos-app` repo): awake once today counts. */
function Flame({ state }: { state: FlameState }) {
  const id = useId().replace(/[^\w-]/g, '');
  const out = state === 'out';
  return (
    <svg className="pg-flame" data-state={state} viewBox="0 0 100 120" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={out ? '#c3cddb' : '#ff5a1f'} />
          <stop offset="1" stopColor={out ? '#aab6c6' : '#ff9b21'} />
        </linearGradient>
      </defs>
      <g className="pg-flame-body">
        <path d={BODY} fill={`url(#${id})`} stroke={INK} strokeLinejoin="round" strokeWidth="7" />
        <path d={CORE} fill={out ? '#e4e9f0' : '#ffd34d'} />
        <g fill="none" stroke={INK} strokeLinecap="round" strokeWidth="5">
          {state === 'lit' ? (
            <>
              <path d="M39 84V88M61 84V88" strokeWidth="7" />
              <path d="M43 96C47 101 53 101 57 96" />
            </>
          ) : (
            <>
              <path d="M35 87C37 90 41 90 43 87M57 87C59 90 63 90 65 87" />
              <path d="M46 98H54" />
            </>
          )}
        </g>
      </g>
    </svg>
  );
}

/**
 * The days in a row at the end of the bar, and the way to /progresso: the number is this browser's own
 * (services/progress, getStudyStreak). The prerendered page has the flame out and no number, in a box of the same size.
 */
export function StreakChip({ guardNav }: { guardNav: (e: React.MouseEvent) => void }) {
  const [location] = useLocation();
  const streak = useStudyStreak();
  const nav = useStrings().common.nav;
  const state: FlameState = !streak || streak.days === 0 ? 'out' : streak.today ? 'lit' : 'waiting';

  return (
    <Link
      href="/progresso"
      className="pg-streak-chip"
      data-state={state}
      aria-label={nav.streak(streak)}
      aria-current={location === '/progresso' ? 'page' : undefined}
      onClick={guardNav}
      data-testid="top-bar-streak"
    >
      <Flame state={state} />
      {/* Keyed by the number: a new one comes in with a hop. */}
      <span key={streak?.days} aria-hidden="true">{streak?.days ?? '\u00a0'}</span>
    </Link>
  );
}
