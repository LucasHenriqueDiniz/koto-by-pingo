import { useStrings } from '../../contexts/LocaleContext';

interface SessionStatsProps {
  correct: number;
  total: number;
  accuracy: number;
}

/** The session so far, under a trainer: attempts, right answers and accuracy, as the family's tiles. */
export function SessionStats({ correct, total, accuracy }: SessionStatsProps) {
  const labels = useStrings().practice.stats;
  if (total === 0) return null;

  return (
    <div className="grid grid-cols-3 gap-2.5" data-testid="session-stats">
      <div className="pg-tile" data-tone="sky">
        <strong>{total}</strong>
        <span>{labels.attempts}</span>
      </div>
      <div className="pg-tile" data-tone="green">
        <strong>{correct}</strong>
        <span>{labels.correct}</span>
      </div>
      <div className="pg-tile" data-tone="beak">
        <strong>{accuracy}%</strong>
        <span>{labels.accuracy}</span>
      </div>
    </div>
  );
}
