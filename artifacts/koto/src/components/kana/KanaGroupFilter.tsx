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
        <p className="text-sm font-medium text-foreground mb-2">{t.filter.script}</p>
        <div className="flex flex-wrap gap-2">
          {SCRIPT_OPTIONS.map(option => (
            <button
              key={option}
              type="button"
              onClick={() => onScriptChange(option)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                script === option
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
              data-testid={`kana-script-${option}`}
            >
              {t.scripts[option]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-foreground mb-2">{t.filter.groups}</p>
        <div className="flex flex-wrap gap-2">
          {GROUP_ORDER.map(group => (
            <button
              key={group}
              type="button"
              onClick={() => toggleGroup(group)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                groupPrefs[group]
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
              data-testid={`kana-group-${group}`}
              aria-pressed={groupPrefs[group]}
            >
              {t.groups[group]}
            </button>
          ))}
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm font-medium text-foreground cursor-pointer w-fit">
        <input
          type="checkbox"
          checked={onlyWeak}
          onChange={e => onOnlyWeakChange(e.target.checked)}
          className="h-4 w-4 rounded border-border accent-[#E5484D]"
          data-testid="kana-only-weak-checkbox"
        />
        {t.filter.onlyWeak}
      </label>
    </div>
  );
}
