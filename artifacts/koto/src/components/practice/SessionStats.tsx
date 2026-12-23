import { Figures } from '../ui/Figures';
import { useStrings } from '../../contexts/LocaleContext';

interface SessionStatsProps {
  correct: number;
  total: number;
  accuracy: number;
}

/** The session so far, under a trainer: attempts, right answers and accuracy, in a line. */
export function SessionStats({ correct, total, accuracy }: SessionStatsProps) {
  const labels = useStrings().practice.stats;
  if (total === 0) return null;

  return (
    <div data-testid="session-stats">
      <Figures
        items={[
          { value: total, label: labels.attempts },
          { value: correct, label: labels.correct },
          { value: `${accuracy}%`, label: labels.accuracy },
        ]}
      />
    </div>
  );
}
