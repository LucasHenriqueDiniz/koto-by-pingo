import type { DailyActivity } from '@/services/progress/progress.local';
import { useStrings } from '../../contexts/LocaleContext';

interface WeeklyActivityChartProps {
  data: DailyActivity[];
}

/** Weekly activity bar chart (real data). Reproduced from the mockup without recharts. */
export function WeeklyActivityChart({ data }: WeeklyActivityChartProps) {
  const chart = useStrings().app.weeklyChart;
  const max = Math.max(1, ...data.map(d => d.count));

  return (
    <div className="h-44 flex items-end justify-between gap-2">
      {data.map(day => {
        const heightPct = Math.round((day.count / max) * 100);
        return (
          <div key={day.date} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
            <span className="text-[12px] font-black text-(--color-text-secondary) tabular-nums">{day.count}</span>
            <div className="w-full bg-pg-ice rounded-[10px] relative flex-1 flex items-end overflow-hidden">
              <div
                className={`w-full rounded-[10px] transition-all duration-700 ${
                  day.isToday ? 'bg-pg-red' : day.count > 0 ? 'bg-pg-sky' : 'bg-pg-line'
                }`}
                style={{ height: `${day.count === 0 ? 2 : heightPct}%` }}
              />
            </div>
            <span className={`text-[12px] font-black ${day.isToday ? 'text-pg-red' : 'text-(--color-text-secondary)'}`}>
              {day.isToday ? chart.today : chart.weekdays[day.weekday]}
            </span>
          </div>
        );
      })}
    </div>
  );
}
