import { useEffect } from 'react';
import { useKanaFilters } from '../hooks/useKanaFilters';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { PageTop, Sheet, Surface } from '../components/kit';
import { KanaGroupFilter } from '../components/kana/KanaGroupFilter';
import { KanaModeSelector } from '../components/kana/KanaModeSelector';
import { KanaSubNav } from '../components/kana/KanaSubNav';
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
    <div className="k-page">
      <PageTop
        title={settings.title}
        lead={settings.description}
        crumbs={[
          { label: strings.common.nav.home, href: '/' },
          { label: strings.common.nav.kana, href: '/kana' },
          { label: strings.kana.subNav.settings },
        ]}
        pose="writing"
      />

      <KanaSubNav />

      <Surface on="floor" last>
        <div className="k-pair items-start">
          <div className="grid gap-[34px]">
            <Sheet as="section" className="grid gap-5">
              <h2 className="pg-section-title">{settings.groupsTitle}</h2>
              <KanaGroupFilter
                script={script}
                onScriptChange={setScript}
                groupPrefs={groupPrefs}
                onGroupPrefsChange={setGroupPrefs}
                onlyWeak={onlyWeak}
                onOnlyWeakChange={setOnlyWeak}
              />
            </Sheet>
            <Sheet as="section" className="grid gap-5">
              <h2 className="pg-section-title">{settings.hintsTitle}</h2>
              <SettingsToggleRow
                icon="stylus"
                label={settings.romajiHint}
                description={settings.romajiHintDescription}
                checked={showRomajiHint}
                onCheckedChange={setShowRomajiHint}
                data-testid="settings-romaji-hint-toggle"
              />
            </Sheet>
          </div>
          <Sheet as="section" className="grid gap-5">
            <h2 className="pg-section-title">{settings.defaultModeTitle}</h2>
            <KanaModeSelector value={trainMode} onChange={setTrainMode} />
          </Sheet>
        </div>
      </Surface>
    </div>
  );
}
