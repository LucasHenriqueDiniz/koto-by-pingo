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
    <div className="flex items-center justify-between gap-4 min-h-[62px] py-2.5">
      <div className="flex items-center gap-3 min-w-0">
        {icon && <MaterialIcon name={icon} size={24} />}
        <div className="min-w-0">
          <p id={labelId} className="font-bold leading-snug">{label}</p>
          {description && <p id={descriptionId} className="text-[15px] leading-snug text-(--color-text-secondary)">{description}</p>}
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
