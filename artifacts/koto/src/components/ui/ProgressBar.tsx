import type { Tone } from '../../constants/tones';

interface ProgressBarProps {
  value: number;
  max?: number;
  tone?: Tone;
  className?: string;
  /** The accessible name of the bar ("Precisão em Básico"). */
  label?: string;
}

/** A thin bar of the family's progress, filled to value / max. */
export function ProgressBar({ value, max = 100, tone = 'red', className = '', label }: ProgressBarProps) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div
      className={`pg-progress pg-progress-thin ${className}`}
      data-tone={tone}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
    >
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}
