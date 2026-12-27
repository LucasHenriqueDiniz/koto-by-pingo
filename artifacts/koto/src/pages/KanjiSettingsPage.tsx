import { useEffect } from 'react';
import { useKanjiFilters } from '../hooks/useKanjiFilters';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { PageTop, Sheet, Surface } from '../components/kit';
import { KanjiModeSelector } from '../components/kanji/KanjiModeSelector';
import { KanjiSubNav } from '../components/kanji/KanjiSubNav';
import { KANJI_LEVELS_AVAILABLE } from '../data/kanji';
import { updatePageSEO } from '../utils/seo';
import type { KanjiTrainingMode } from '../types/kanji';
import { useStrings } from '../contexts/LocaleContext';

export function KanjiSettingsPage() {
  const { level, setLevel, onlyWeak, setOnlyWeak } = useKanjiFilters();
  const [trainMode, setTrainMode] = useLocalStorage<KanjiTrainingMode>('kanji_train_mode', 'flashcards');
  const t = useStrings();
  const settings = t.kanji.settings;
  const filters = t.kanji.filters;

  useEffect(() => {
    updatePageSEO(settings.seoTitle, settings.seoDescription);
  }, [settings.seoTitle, settings.seoDescription]);

  return (
    <div className="k-page">
      <PageTop
        title={settings.title}
        lead={settings.description}
        crumbs={[
          { label: t.common.nav.home, href: '/' },
          { label: t.common.nav.kanji, href: '/kanji' },
          { label: t.kanji.subNav.settings },
        ]}
        pose="writing"
      />

      <KanjiSubNav />

      <Surface on="floor" last>
        <div className="k-pair items-start">
          <Sheet as="section" className="grid gap-5">
            <h2 className="pg-section-title">{settings.levelAndFilters}</h2>
            <div>
              <p className="pg-label mb-2">{filters.jlptLevel}</p>
              <div className="flex flex-wrap gap-2">
                {KANJI_LEVELS_AVAILABLE.map(l => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLevel(l)}
                    aria-pressed={level === l}
                    className="pg-chip"
                    data-testid={`kanji-settings-level-${l}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex items-center gap-3 min-h-11 font-bold cursor-pointer w-fit">
              <input
                type="checkbox"
                checked={onlyWeak}
                onChange={e => setOnlyWeak(e.target.checked)}
                className="size-6 accent-(--pg-red)"
                data-testid="kanji-settings-only-weak-checkbox"
              />
              {filters.onlyWeak}
            </label>
          </Sheet>

          <Sheet as="section" className="grid gap-5">
            <h2 className="pg-section-title">{settings.defaultMode}</h2>
            <KanjiModeSelector value={trainMode} onChange={setTrainMode} />
          </Sheet>
        </div>
      </Surface>
    </div>
  );
}
