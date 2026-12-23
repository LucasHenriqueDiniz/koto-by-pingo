import { MaterialIcon, type MaterialIconName } from '../ui/MaterialIcon';

export interface ModeRow<Id extends string> {
  id: Id;
  icon: MaterialIconName;
  title: string;
  description: string;
}

interface ModeListProps<Id extends string> {
  modes: ModeRow<Id>[];
  onStart: (mode: Id) => void;
  testIdPrefix: string;
}

/** The ways to practise, a ruled line each, two to a row from 1024px. The whole line starts it. */
export function ModeList<Id extends string>({ modes, onStart, testIdPrefix }: ModeListProps<Id>) {
  return (
    <ul className="grid lg:grid-cols-2 lg:gap-x-14 border-t border-pg-line-2">
      {modes.map(mode => (
        <li key={mode.id} className="border-b border-pg-line-2">
          <button
            type="button"
            onClick={() => onStart(mode.id)}
            className="group grid grid-cols-[32px_minmax(0,1fr)_auto] items-center gap-x-3 w-full min-h-[74px] py-2 text-left cursor-pointer hover:bg-pg-ice transition-colors"
            data-testid={`${testIdPrefix}-${mode.id}`}
          >
            <MaterialIcon name={mode.icon} size={26} />
            <span>
              <strong className="block text-[17px] leading-snug">{mode.title}</strong>
              <span className="block text-[15.5px] leading-snug text-(--color-text-secondary)">{mode.description}</span>
            </span>
            <MaterialIcon name="arrow_forward" size={20} className="text-pg-red-ink transition-transform group-hover:translate-x-1" />
          </button>
        </li>
      ))}
    </ul>
  );
}
