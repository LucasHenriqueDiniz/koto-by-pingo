import { MaterialIcon, type MaterialIconName } from './MaterialIcon';
import type { Tone } from '../../constants/tones';

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: MaterialIconName;
  iconFilled?: boolean;
  tone?: Tone;
  subtitle?: string;
  className?: string;
}

/** A number with its label and an icon in a tone, the family's stat card. */
export function StatCard({ label, value, icon, iconFilled, tone = 'sky', subtitle, className = '' }: StatCardProps) {
  return (
    <div className={`pg-card flex items-center gap-3 p-4 ${className}`} data-tone={tone}>
      {icon && (
        <span className="pg-icon-box size-11 rounded-xl">
          <MaterialIcon name={icon} filled={iconFilled} size={22} />
        </span>
      )}
      <div className="min-w-0">
        <p className="text-[26px] font-black leading-none tabular-nums text-foreground">{value}</p>
        <p className="mt-1 text-[13px] font-extrabold text-(--color-text-secondary)">{label}</p>
        {subtitle && <p className="text-xs font-semibold text-(--color-text-secondary)">{subtitle}</p>}
      </div>
    </div>
  );
}
