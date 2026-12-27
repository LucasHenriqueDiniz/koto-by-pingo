import type { KanaGroup, KanaType } from '../../types/kana';
import { useStrings } from '../../contexts/LocaleContext';

const GROUP_ORDER: KanaGroup[] = ['basic', 'dakuten', 'handakuten', 'yoon'];

const SCRIPT_OPTIONS: KanaType[] = ['hiragana', 'katakana', 'mixed'];

interface KanaGroupFilterProps {
  script: KanaType;
  onScriptChange: (script: KanaType) => void;
  groupPrefs: Record<KanaGroup, boolean>;
  onGroupPrefsChange: (prefs: Record<KanaGroup, boolean>) => void;
  onlyWeak: boolean;
  onOnlyWeakChange: (value: boolean) => void;
}

export function KanaGroupFilter({
  script,
  onScriptChange,
  groupPrefs,
  onGroupPrefsChange,
  onlyWeak,
  onOnlyWeakChange,
}: KanaGroupFilterProps) {
  const t = useStrings().kana;

  const toggleGroup = (group: KanaGroup) => {
    onGroupPrefsChange({ ...groupPrefs, [group]: !groupPrefs[group] });
  };

  return (
    <div className="space-y-4" data-testid="kana-group-filter">
      <div>
        <p className="pg-label mb-2">{t.filter.script}</p>
        <div className="flex flex-wrap gap-2">
          {SCRIPT_OPTIONS.map(option => (
            <button
              key={option}
              type="button"
              onClick={() => onScriptChange(option)}
              aria-pressed={script === option}
              className="pg-chip"
              data-testid={`kana-script-${option}`}
            >
              {t.scripts[option]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="pg-label mb-2">{t.filter.groups}</p>
        <div className="flex flex-wrap gap-2">
          {GROUP_ORDER.map(group => (
            <button
              key={group}
              type="button"
              onClick={() => toggleGroup(group)}
              className="pg-chip"
              data-testid={`kana-group-${group}`}
              aria-pressed={groupPrefs[group]}
            >
              {t.groups[group]}
            </button>
          ))}
        </div>
      </div>

      <label className="flex items-center gap-3 min-h-11 font-bold cursor-pointer w-fit">
        <input
          type="checkbox"
          checked={onlyWeak}
          onChange={e => onOnlyWeakChange(e.target.checked)}
          className="size-6 accent-(--pg-red)"
          data-testid="kana-only-weak-checkbox"
        />
        {t.filter.onlyWeak}
      </label>
    </div>
  );
}
