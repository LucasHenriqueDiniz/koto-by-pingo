import type { MaterialIconName } from '../ui/MaterialIcon';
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
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" data-testid="kana-mode-selector">
      {KANA_MODES.map(mode => {
        const active = value === mode;
        return (
          <button
            key={mode}
            type="button"
            onClick={() => onChange(mode)}
            aria-pressed={active}
            className={`rounded-[18px] border-2 px-3.5 py-3 text-left transition-colors ${
              active ? 'border-pg-sky-line bg-pg-sky-wash' : 'border-pg-line-2 bg-(--pg-surface) hover:border-pg-sky-line'
            }`}
            data-testid={`kana-mode-${mode}`}
          >
            <p className={`text-[15px] font-black ${active ? 'text-pg-sky-ink' : 'text-foreground'}`}>{modes[mode].label}</p>
            <p className="hidden sm:block text-[13px] font-semibold leading-snug text-(--color-text-secondary) mt-0.5">{modes[mode].description}</p>
          </button>
        );
      })}
    </div>
  );
}
