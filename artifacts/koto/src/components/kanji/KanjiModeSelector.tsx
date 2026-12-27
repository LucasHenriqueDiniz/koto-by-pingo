import { MaterialIcon, type MaterialIconName } from '../ui/MaterialIcon';
import type { KanjiTrainingMode } from '../../types/kanji';
import { useStrings } from '../../contexts/LocaleContext';
import type { Strings } from '../../strings';

type KanjiModeCopy = Strings['kanji']['modes'][keyof Strings['kanji']['modes']];

/** The training modes in display order. Their label, description and tag live in the `kanji.modes` catalogue. */
export const KANJI_MODES: KanjiTrainingMode[] = ['flashcards', 'multiple_choice', 'matching_pairs', 'tracing'];

/** Mode id → its key in the `kanji.modes` catalogue (the ids are snake_case, catalogue keys camelCase). */
const KANJI_MODE_COPY_KEYS: Record<KanjiTrainingMode, keyof Strings['kanji']['modes']> = {
  flashcards: 'flashcards',
  multiple_choice: 'multipleChoice',
  matching_pairs: 'matchingPairs',
  tracing: 'tracing',
};

/** The label, description and tag of a mode in the current locale. */
export function useKanjiModeCopy(): (mode: KanjiTrainingMode) => KanjiModeCopy {
  const modes = useStrings().kanji.modes;
  return mode => modes[KANJI_MODE_COPY_KEYS[mode]];
}

export const KANJI_MODE_ICONS: Record<KanjiTrainingMode, MaterialIconName> = {
  flashcards: 'style',
  multiple_choice: 'quiz',
  matching_pairs: 'join_inner',
  tracing: 'stylus',
};

interface KanjiModeSelectorProps {
  value: KanjiTrainingMode;
  onChange: (mode: KanjiTrainingMode) => void;
}

export function KanjiModeSelector({ value, onChange }: KanjiModeSelectorProps) {
  const modeCopy = useKanjiModeCopy();
  return (
    <div className="grid grid-cols-2 gap-2.5" data-testid="kanji-mode-selector">
      {KANJI_MODES.map(mode => {
        const active = value === mode;
        const copy = modeCopy(mode);
        return (
          <button
            key={mode}
            type="button"
            onClick={() => onChange(mode)}
            aria-pressed={active}
            className="nb-choice"
            data-testid={`kanji-mode-${mode}`}
          >
            <MaterialIcon name={KANJI_MODE_ICONS[mode]} filled={active} size={24} />
            <strong>{copy.label}</strong>
            <span>{copy.description}</span>
          </button>
        );
      })}
    </div>
  );
}
