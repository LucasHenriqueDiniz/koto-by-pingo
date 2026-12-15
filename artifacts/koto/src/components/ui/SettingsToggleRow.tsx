import { useId } from 'react';
import { Switch } from '@/components/ui/switch';
import { MaterialIcon, type MaterialIconName } from '@/components/ui/MaterialIcon';

interface SettingsToggleRowProps {
  icon?: MaterialIconName;
  label: string;
  description?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  'data-testid'?: string;
}

export function SettingsToggleRow({
  icon,
  label,
  description,
  checked,
  onCheckedChange,
  'data-testid': testId,
}: SettingsToggleRowProps) {
  // The switch is a bare button, so it takes its name and description from the text beside it.
  const id = useId();
  const labelId = `${id}-label`;
  const descriptionId = `${id}-description`;

  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="flex items-center gap-3 min-w-0">
        {icon && (
          <span className="pg-icon-box size-10 rounded-xl">
            <MaterialIcon name={icon} size={20} />
          </span>
        )}
        <div className="min-w-0">
          <p id={labelId} className="text-[15px] font-extrabold text-foreground">{label}</p>
          {description && <p id={descriptionId} className="text-[13px] font-semibold text-(--color-text-secondary)">{description}</p>}
        </div>
      </div>
      <Switch
        checked={checked}
        onCheckedChange={onCheckedChange}
        aria-labelledby={labelId}
        aria-describedby={description ? descriptionId : undefined}
        data-testid={testId}
      />
    </div>
  );
}
