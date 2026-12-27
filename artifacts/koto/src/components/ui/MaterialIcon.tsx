import { cn } from '@/lib/utils';
import { MATERIAL_ICONS } from './materialIcons';

export type MaterialIconName = (typeof MATERIAL_ICONS)[number];

interface MaterialIconProps extends Omit<React.ComponentProps<'span'>, 'children'> {
  name: MaterialIconName;
  filled?: boolean;
  size?: number;
  weight?: 400 | 500 | 700;
}

export function MaterialIcon({ name, filled = false, size = 24, weight = 400, className, style, ...props }: MaterialIconProps) {
  return (
    <span
      aria-hidden={props['aria-label'] ? undefined : true}
      {...props}
      className={cn('material-symbols-outlined select-none', className)}
      style={{
        fontSize: size,
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' 24`,
        lineHeight: 1,
        ...style,
      }}
    >
      {name}
    </span>
  );
}
