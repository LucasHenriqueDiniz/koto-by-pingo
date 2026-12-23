import { MaterialIcon } from '../ui/MaterialIcon';
import { useStrings } from '../../contexts/LocaleContext';
import type { ModeRow } from './ModeList';

interface ModeSwitchProps<Id extends string> {
  modes: Pick<ModeRow<Id>, 'id' | 'icon' | 'title'>[];
  current: Id;
  onPick: (mode: Id) => void;
}

/** The other ways to practise, in the rail beside a drill: one tap to change, without going back to the hub. */
export function ModeSwitch<Id extends string>({ modes, current, onPick }: ModeSwitchProps<Id>) {
  const t = useStrings().practice;
  return (
    <nav aria-label={t.modesTitle} className="grid gap-2 max-lg:hidden" data-testid="mode-switch">
      <h2 className="pg-label">{t.modesTitle}</h2>
      <ul className="nb-index">
        {modes.map(mode => (
          <li key={mode.id}>
            <button type="button" onClick={() => onPick(mode.id)} aria-current={mode.id === current || undefined}>
              <MaterialIcon name={mode.icon} size={22} />
              {mode.title}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
