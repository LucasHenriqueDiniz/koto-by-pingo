import { useStrings } from '../../contexts/LocaleContext';

/** A clock with its hands at the time a question asks about. */
export function Clock({ time: [hour, minute] }: { time: [number, number] }) {
  const t = useStrings().path.lesson;
  const hand = (turn: number, length: number) => `M50 50L${(50 + length * Math.sin(turn * 2 * Math.PI)).toFixed(1)} ${(50 - length * Math.cos(turn * 2 * Math.PI)).toFixed(1)}`;
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label={t.clock(`${hour}:${String(minute).padStart(2, '0')}`)} className="pl-clock">
      <circle cx="50" cy="50" r="46" />
      {Array.from({ length: 12 }, (_, i) => {
        const turn = ((i + 1) / 12) * 2 * Math.PI;
        return <text key={i} x={(50 + 36 * Math.sin(turn)).toFixed(1)} y={(53.4 - 36 * Math.cos(turn)).toFixed(1)}>{i + 1}</text>;
      })}
      <path className="pl-clock-hour" d={hand(((hour % 12) + minute / 60) / 12, 20)} />
      <path d={hand(minute / 60, 29)} />
    </svg>
  );
}
