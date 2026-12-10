import { useEffect } from 'react';
import { useKanaFilters } from '../hooks/useKanaFilters';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { KanaGroupFilter } from '../components/kana/KanaGroupFilter';
import { KanaModeSelector } from '../components/kana/KanaModeSelector';
import { KanaSubNav } from '../components/kana/KanaSubNav';
import { PageHeader } from '../components/ui/PageHeader';
import { SettingsToggleRow } from '../components/ui/SettingsToggleRow';
import { updatePageSEO } from '../utils/seo';
import type { KanaTrainingMode } from '../types/kana';
import { useStrings } from '../contexts/LocaleContext';

export function KanaSettingsPage() {
  const { script, setScript, groupPrefs, setGroupPrefs, onlyWeak, setOnlyWeak } = useKanaFilters();
  const [trainMode, setTrainMode] = useLocalStorage<KanaTrainingMode>('kana_train_mode', 'typing');
  const [showRomajiHint, setShowRomajiHint] = useLocalStorage('kana_romaji_hint', false);
  const settings = useStrings().kana.settings;

  useEffect(() => {
    updatePageSEO(settings.seoTitle, settings.seoDescription);
  }, [settings]);

  return (
    <div>
      <PageHeader title={settings.title} description={settings.description} color="#16A34A" />

      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
        <KanaSubNav />

        <section className="bg-card border border-border rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="font-heading text-lg font-bold text-foreground">{settings.groupsTitle}</h2>
          <KanaGroupFilter
            script={script}
            onScriptChange={setScript}
            groupPrefs={groupPrefs}
            onGroupPrefsChange={setGroupPrefs}
            onlyWeak={onlyWeak}
            onOnlyWeakChange={setOnlyWeak}
          />
        </section>

        <section className="bg-card border border-border rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="font-heading text-lg font-bold text-foreground">{settings.defaultModeTitle}</h2>
          <KanaModeSelector value={trainMode} onChange={setTrainMode} />
        </section>

        <section className="bg-card border border-border rounded-2xl p-5 sm:p-6">
          <h2 className="font-heading text-lg font-bold text-foreground mb-2">{settings.hintsTitle}</h2>
          <SettingsToggleRow
            icon="stylus"
            label={settings.romajiHint}
            description={settings.romajiHintDescription}
            checked={showRomajiHint}
            onCheckedChange={setShowRomajiHint}
            data-testid="settings-romaji-hint-toggle"
          />
        </section>
      </div>
    </div>
  );
}
