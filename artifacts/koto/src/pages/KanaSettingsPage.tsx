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
  const strings = useStrings();
  const settings = strings.kana.settings;

  useEffect(() => {
    updatePageSEO(settings.seoTitle, settings.seoDescription);
  }, [settings]);

  return (
    <div>
      <PageHeader
        title={settings.title}
        description={settings.description}
        crumbs={[
          { label: strings.common.nav.home, href: '/' },
          { label: strings.common.nav.kana, href: '/kana' },
          { label: strings.kana.subNav.settings },
        ]}
      />

      <KanaSubNav />

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pg-page">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-11 lg:grid-cols-2 lg:gap-16 items-start">
        <div className="grid gap-11">
        <section className="nb-column grid gap-5">
          <h2 className="pg-section-title">{settings.groupsTitle}</h2>
          <KanaGroupFilter
            script={script}
            onScriptChange={setScript}
            groupPrefs={groupPrefs}
            onGroupPrefsChange={setGroupPrefs}
            onlyWeak={onlyWeak}
            onOnlyWeakChange={setOnlyWeak}
          />
        </section>
        <section className="nb-column grid gap-5">
          <h2 className="pg-section-title">{settings.hintsTitle}</h2>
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
        <section className="nb-column grid gap-5">
          <h2 className="pg-section-title">{settings.defaultModeTitle}</h2>
          <KanaModeSelector value={trainMode} onChange={setTrainMode} />
        </section>
        </div>
      </div>
    </div>
  );
}
