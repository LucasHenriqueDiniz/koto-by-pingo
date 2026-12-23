import { useEffect } from 'react';
import { useKanjiFilters } from '../hooks/useKanjiFilters';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { KanjiModeSelector } from '../components/kanji/KanjiModeSelector';
import { KanjiSubNav } from '../components/kanji/KanjiSubNav';
import { PageHeader } from '../components/ui/PageHeader';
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
    <div>
      <PageHeader
        title={settings.title}
        description={settings.description}
        crumbs={[
          { label: t.common.nav.home, href: '/' },
          { label: t.common.nav.kanji, href: '/kanji' },
          { label: t.kanji.subNav.settings },
        ]}
      />

      <KanjiSubNav />

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pg-page pg-page-narrow">

        <section className="pg-panel">
          <h2 className="pg-panel-title">{settings.levelAndFilters}</h2>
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
          <label className="flex items-center gap-2.5 text-[15px] font-extrabold text-foreground cursor-pointer w-fit">
            <input
              type="checkbox"
              checked={onlyWeak}
              onChange={e => setOnlyWeak(e.target.checked)}
              className="size-5 rounded accent-(--pg-sky)"
              data-testid="kanji-settings-only-weak-checkbox"
            />
            {filters.onlyWeak}
          </label>
        </section>

        <section className="pg-panel">
          <h2 className="pg-panel-title">{settings.defaultMode}</h2>
          <KanjiModeSelector value={trainMode} onChange={setTrainMode} />
        </section>
      </div>
    </div>
  );
}
