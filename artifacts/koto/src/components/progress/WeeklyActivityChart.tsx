import type { DailyActivity } from '@/services/progress/progress.local';
import { useStrings } from '../../contexts/LocaleContext';

interface WeeklyActivityChartProps {
  data: DailyActivity[];
}

/** The answers of each day of the week: a bar of ink per day, today's in red, standing on a ruled line. */
export function WeeklyActivityChart({ data }: WeeklyActivityChartProps) {
  const chart = useStrings().app.weeklyChart;
  const max = Math.max(1, ...data.map(d => d.count));

  return (
    <ol className="nb-week">
      {data.map(day => (
        <li key={day.date} data-today={day.isToday || undefined}>
          <span className="tabular-nums">{day.count}</span>
          <span aria-hidden="true"><span style={{ height: `${Math.round((day.count / max) * 100)}%` }} /></span>
          <span>{day.isToday ? chart.today : chart.weekdays[day.weekday]}</span>
        </li>
      ))}
    </ol>
  );
}
