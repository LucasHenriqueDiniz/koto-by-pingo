import { Link, useLocation } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { KANJI_MODES, KANJI_MODE_ICONS, useKanjiModeCopy } from '../components/kanji/KanjiModeSelector';
import { KanjiSubNav } from '../components/kanji/KanjiSubNav';
import { PageHeader } from '../components/ui/PageHeader';
import { AdSlot } from '../components/ads/AdSlot';
import { usePageSEO } from '../hooks/usePageSEO';
import { HubGuide } from '../components/content/HubGuide';
import { HUB_GUIDES } from '../data/hubGuides';
import { getKanjiStats, getKanjiAccuracy } from '../services/progress/progress.local';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { KanjiTrainingMode } from '../types/kanji';
import { useStrings } from '../contexts/LocaleContext';

export function KanjiHubPage() {
  const [, navigate] = useLocation();
  const [, setKanjiMode] = useLocalStorage<KanjiTrainingMode>('kanji_train_mode', 'flashcards');
  const hub = useStrings().kanji.hub;
  const modeCopy = useKanjiModeCopy();

  usePageSEO(hub.title, hub.description);

  const stats = getKanjiStats();
  const accuracy = getKanjiAccuracy();
  const masteryPct = stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;

  const startMode = (mode: KanjiTrainingMode) => {
    setKanjiMode(mode);
    navigate('/kanji/treinar');
  };

  return (
    <div>
      <PageHeader title={hub.title} description={hub.description}>
        <Link
          href="/kanji/configurar"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-foreground text-sm font-medium hover:bg-muted transition-colors"
          data-testid="kanji-configure-header"
        >
          <MaterialIcon name="tune" size={18} />
          {hub.settings}
        </Link>
      </PageHeader>

      <div className="max-w-6xl mx-auto px-5 lg:px-10 py-8 space-y-7">
        <KanjiSubNav />

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="bg-card border border-border rounded-xl p-[18px]">
            <p className="text-[11px] font-bold text-[--color-text-secondary] uppercase tracking-wider mb-2">{hub.mastered}</p>
            <p className="font-heading text-2xl font-extrabold text-foreground">
              {stats.mastered}<span className="text-base text-muted-foreground/50">/{stats.total}</span>
            </p>
            <div className="w-full h-1 bg-accent rounded-full overflow-hidden mt-2.5">
              <div className="h-full bg-primary rounded-full" style={{ width: `${masteryPct}%` }} />
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-[18px]">
            <p className="text-[11px] font-bold text-[--color-text-secondary] uppercase tracking-wider mb-2">{hub.accuracy}</p>
            <p className="font-heading text-2xl font-extrabold text-[hsl(var(--tertiary))]">{accuracy}%</p>
            <div className="w-full h-1 bg-[hsl(var(--tertiary))]/15 rounded-full overflow-hidden mt-2.5">
              <div className="h-full bg-[hsl(var(--tertiary))] rounded-full" style={{ width: `${accuracy}%` }} />
            </div>
          </div>
          <div className="bg-card border border-border rounded-xl p-[18px]">
            <p className="text-[11px] font-bold text-[--color-text-secondary] uppercase tracking-wider mb-2">{hub.seen}</p>
            <p className="font-heading text-2xl font-extrabold text-foreground">{stats.seen}<span className="text-base text-muted-foreground/50">/{stats.total}</span></p>
            <p className="text-xs text-[--color-text-secondary] mt-1.5">{stats.weak}{hub.weakToReview}</p>
          </div>
        </section>

        <AdSlot slot="banner" />

        {/* Training modes */}
        <section>
          <h2 className="font-heading text-xl font-bold text-foreground mb-4">{hub.modesTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {KANJI_MODES.map(mode => {
              const copy = modeCopy(mode);
              return (
                <button
                  key={mode}
                  onClick={() => startMode(mode)}
                  className="text-left bg-card border border-border rounded-2xl p-5 flex flex-col gap-3.5 hover:border-primary hover:shadow-sm hover:-translate-y-0.5 transition-all"
                  data-testid={`kanji-hub-mode-${mode}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center text-primary flex-shrink-0">
                      <MaterialIcon name={KANJI_MODE_ICONS[mode]} filled size={22} />
                    </div>
                    <span className="text-[11px] font-bold text-[--color-text-secondary] bg-background border border-border px-2 py-0.5 rounded-full">
                      {copy.tag}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-foreground mb-0.5">{copy.label}</h3>
                    <p className="text-xs text-[--color-text-secondary] leading-relaxed">{copy.description}</p>
                  </div>
                  <div className="flex items-center gap-1 text-primary text-sm font-bold">
                    {`${hub.practice} `}<MaterialIcon name="arrow_forward" size={16} />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Cross-link to vocabulary */}
        <section className="bg-card border border-border rounded-2xl p-6 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h3 className="font-heading text-lg font-bold text-foreground">{hub.vocabularyTitle}</h3>
            <p className="text-sm text-[--color-text-secondary] mt-1">{hub.vocabularyText}</p>
          </div>
          <Link
            href="/vocabulario"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium flex-shrink-0"
          >
            {`${hub.vocabularyLink} `}<MaterialIcon name="arrow_forward" size={16} />
          </Link>
        </section>

        <HubGuide guide={HUB_GUIDES.kanji} />
      </div>
    </div>
  );
}
