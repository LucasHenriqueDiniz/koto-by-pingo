import { MaterialIcon, type MaterialIconName } from '../ui/MaterialIcon';
import type { KanaTrainingMode } from '../../types/kana';
import { useStrings } from '../../contexts/LocaleContext';

/** The modes in display order. Labels, descriptions and tags live in `t.kana.modes`. */
export const KANA_MODES: KanaTrainingMode[] = [
  'typing',
  'flashcards',
  'multiple_choice',
  'matching_pairs',
  'listening',
  'word_builder',
  'tracing',
];

export const KANA_MODE_ICONS: Record<KanaTrainingMode, MaterialIconName> = {
  typing: 'keyboard',
  flashcards: 'style',
  multiple_choice: 'quiz',
  matching_pairs: 'join_inner',
  listening: 'volume_up',
  word_builder: 'construction',
  tracing: 'stylus',
};

interface KanaModeSelectorProps {
  value: KanaTrainingMode;
  onChange: (mode: KanaTrainingMode) => void;
}

export function KanaModeSelector({ value, onChange }: KanaModeSelectorProps) {
  const modes = useStrings().kana.modes;
  return (
    <div className="grid grid-cols-2 gap-2.5" data-testid="kana-mode-selector">
      {KANA_MODES.map(mode => {
        const active = value === mode;
        return (
          <button
            key={mode}
            type="button"
            onClick={() => onChange(mode)}
            aria-pressed={active}
            className="nb-choice"
            data-testid={`kana-mode-${mode}`}
          >
            <MaterialIcon name={KANA_MODE_ICONS[mode]} filled={active} size={24} />
            <strong>{modes[mode].label}</strong>
            <span>{modes[mode].description}</span>
          </button>
        );
      })}
    </div>
  );
}
