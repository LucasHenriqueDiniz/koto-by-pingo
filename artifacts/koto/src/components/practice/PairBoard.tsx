import type { ReactNode } from 'react';
import { MaterialIcon } from '../ui/MaterialIcon';
import { Sticker } from './Sticker';

/** A dot per matched pair, so the two halves of a pair can be found again: the family's tones. */
export const PAIR_COLORS = ['var(--pg-sky)', 'var(--pg-red)', 'var(--pg-grape)', 'var(--pg-green)', 'var(--pg-beak)', 'var(--pg-sky-edge)'];

export interface PairTile {
  id: string;
  label: ReactNode;
  mark?: 'selected' | 'correct' | 'wrong';
  /** The pair's colour once matched. */
  dot?: string;
  'data-testid': string;
}

interface PairBoardProps {
  instructions: string;
  matched: number;
  pairs: number;
  /** The session's score so far, once there is one. */
  score?: ReactNode;
  left: PairTile[];
  right: PairTile[];
  onLeft: (id: string) => void;
  onRight: (id: string) => void;
  /** Classes for each column's text: the Japanese side bigger. */
  leftClassName?: string;
  rightClassName?: string;
  leftLang?: string;
  rightLang?: string;
  'data-testid': string;
}

/** The matching modes' board: two columns of tiles in the family's option style, and the round's progress. */
export function PairBoard({
  instructions,
  matched,
  pairs,
  score,
  left,
  right,
  onLeft,
  onRight,
  leftClassName = '',
  rightClassName = '',
  leftLang,
  rightLang,
  ...props
}: PairBoardProps) {
  const tile = (item: PairTile, onClick: (id: string) => void, className: string, lang: string | undefined) => (
    <button
      key={item.id}
      type="button"
      onClick={() => onClick(item.id)}
      disabled={item.mark === 'correct'}
      lang={lang}
      className={`pg-option ${lang === 'ja' ? 'font-japanese' : ''} ${className}`}
      data-variant="pair"
      data-mark={item.mark}
      data-testid={item['data-testid']}
    >
      {item.dot && <span aria-hidden="true" className="pg-pair-dot" style={{ backgroundColor: item.dot }} />}
      {item.label}
    </button>
  );

  return (
    <div className="grid gap-[18px]">
      <div className="grid gap-3">
        <p className="pg-options-legend">{instructions}</p>
        <div className="flex items-center gap-3">
          <div className="pg-progress flex-1" data-tone="green" aria-hidden="true">
            <span style={{ width: `${(matched / Math.max(pairs, 1)) * 100}%` }} />
          </div>
          <span className="text-sm font-black text-[--color-text-secondary] tabular-nums">
            {matched}/{pairs}
          </span>
        </div>
        {score && <p className="text-sm font-bold text-[--color-text-secondary]">{score}</p>}
      </div>

      <div className="grid grid-cols-2 gap-x-3 sm:gap-x-4" data-testid={props['data-testid']}>
        <div className="grid gap-y-2 content-start">{left.map(item => tile(item, onLeft, leftClassName, leftLang))}</div>
        <div className="grid gap-y-2 content-start">{right.map(item => tile(item, onRight, rightClassName, rightLang))}</div>
      </div>
    </div>
  );
}

interface PairRoundDoneProps {
  pairs: number;
  label: string;
  summary: ReactNode;
  newRound: string;
  onNewRound: () => void;
  'data-testid': string;
}

/** The end of a matching round: Pingo celebrating, the pairs, the session so far and a new round. */
export function PairRoundDone({ pairs, label, summary, newRound, onNewRound, ...props }: PairRoundDoneProps) {
  return (
    <div className="pg-panel justify-items-center text-center py-8">
      <div className="w-24" aria-hidden="true">
        <Sticker pose="celebrate" eager />
      </div>
      <div>
        <p className="text-3xl font-black text-pg-green-ink">
          {pairs}/{pairs}
        </p>
        <p className="text-[15px] font-bold text-[--color-text-secondary] mt-1">{label}</p>
      </div>
      <p className="text-sm font-bold text-[--color-text-secondary]">{summary}</p>
      <button type="button" onClick={onNewRound} autoFocus className="pg-btn pg-btn-primary" data-testid={props['data-testid']}>
        {newRound}
        <MaterialIcon name="arrow_forward" size={20} />
      </button>
    </div>
  );
}
