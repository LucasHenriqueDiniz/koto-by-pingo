import { MaterialIcon } from '@/components/ui/MaterialIcon';
import type { ModeRow } from '@/components/practice/ModeList';
import { Sheet, type TapeColour, type Tint } from './Paper';

const TINTS: Tint[] = ['sun', 'leaf', 'sky', 'blossom'];
const TAPES: TapeColour[] = ['red', 'gold', 'blue'];

/** The ways to practise, a note taped down for each. The whole note starts it. */
export function ModeNotes<Id extends string>({ modes, onStart, testIdPrefix }: { modes: ModeRow<Id>[]; onStart: (mode: Id) => void; testIdPrefix: string }) {
  return (
    <ul className="k-notes">
      {modes.map((mode, i) => (
        <li key={mode.id}>
          <Sheet as="button" type="button" tint={TINTS[i % TINTS.length]} tape={TAPES[i % TAPES.length]} onClick={() => onStart(mode.id)} className="k-press k-note" data-testid={`${testIdPrefix}-${mode.id}`}>
            <MaterialIcon name={mode.icon} size={32} />
            <span>
              <strong>{mode.title}</strong>
              <span>{mode.description}</span>
            </span>
          </Sheet>
        </li>
      ))}
    </ul>
  );
}
