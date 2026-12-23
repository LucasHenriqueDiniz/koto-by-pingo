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
import { LANDING_ASSETS } from '../constants/landingAssets';
import type { Tone } from '../constants/tones';
import type { KanjiTrainingMode } from '../types/kanji';
import { useStrings } from '../contexts/LocaleContext';

/** A tone per mode, so the cards read as a set, as the family's module cards do. */
const MODE_TONES: Tone[] = ['sky', 'grape', 'beak', 'green'];

/** Kanji's home, laid out like Kana's: header, sections as tabs, the page and its rail. */
export function KanjiHubPage() {
  const [, navigate] = useLocation();
  const [, setKanjiMode] = useLocalStorage<KanjiTrainingMode>('kanji_train_mode', 'flashcards');
  const strings = useStrings();
  const hub = strings.kanji.hub;
  const modeCopy = useKanjiModeCopy();

  usePageSEO(hub.seoTitle, hub.description);

  const stats = getKanjiStats();
  const accuracy = getKanjiAccuracy();
  const masteryPct = stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;

  const startMode = (mode: KanjiTrainingMode) => {
    setKanjiMode(mode);
    navigate('/kanji/treinar');
  };

  return (
    <div>
      <PageHeader
        title={hub.title}
        description={hub.description}
        crumbs={[{ label: strings.common.nav.home, href: '/' }, { label: hub.title }]}
        art={LANDING_ASSETS.writing}
      >
        <Link href="/kanji/treinar" className="pg-btn pg-btn-primary" data-testid="kanji-hub-start">
          {hub.start}
          <MaterialIcon name="arrow_forward" size={20} />
        </Link>
        <Link href="/kanji/configurar" className="pg-btn" data-testid="kanji-configure-header">
          <MaterialIcon name="tune" size={20} />
          {hub.settings}
        </Link>
      </PageHeader>

      <KanjiSubNav />

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-hub">
        <div className="pg-hub-main">
          <section className="pg-panel" aria-labelledby="kanji-hub-progress">
            <h2 id="kanji-hub-progress" className="pg-panel-title">
              <MaterialIcon name="bar_chart" size={26} className="text-pg-red" />
              {hub.progressTitle}
            </h2>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="pg-tile" data-tone="sky">
                <strong>
                  {stats.mastered}
                  <span className="text-[15px] opacity-60">/{stats.total}</span>
                </strong>
                <span>{hub.mastered}</span>
              </div>
              <div className="pg-tile" data-tone="green">
                <strong>{accuracy}%</strong>
                <span>{hub.accuracy}</span>
              </div>
              <div className="pg-tile" data-tone="beak">
                <strong>
                  {stats.seen}
                  <span className="text-[15px] opacity-60">/{stats.total}</span>
                </strong>
                <span>{hub.seen}</span>
              </div>
            </div>
            <div className="pg-progress" data-tone="sky" role="progressbar" aria-label={hub.mastered} aria-valuemin={0} aria-valuemax={100} aria-valuenow={masteryPct}>
              <span style={{ width: `${masteryPct}%` }} />
            </div>
          </section>

          <AdSlot slot="banner" />

          <section aria-labelledby="kanji-hub-modes">
            <h2 id="kanji-hub-modes" className="pg-section-title mb-4">{hub.modesTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {KANJI_MODES.map((mode, i) => {
                const copy = modeCopy(mode);
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => startMode(mode)}
                    className="pg-card-link text-left p-4 sm:p-5 mb-1 grid grid-cols-[auto_minmax(0,1fr)_auto] sm:grid-cols-1 items-center sm:items-stretch gap-3"
                    data-tone={MODE_TONES[i % MODE_TONES.length]}
                    data-testid={`kanji-hub-mode-${mode}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="pg-icon-box">
                        <MaterialIcon name={KANJI_MODE_ICONS[mode]} filled size={24} />
                      </span>
                      <span className="pg-chip text-[11px] px-2.5 py-0.5 max-sm:hidden">{copy.tag}</span>
                    </div>
                    <div>
                      <h3 className="text-[17px] sm:text-[18px] font-black text-foreground leading-tight">{copy.label}</h3>
                      <p className="text-[14px] font-semibold text-(--color-text-secondary) leading-snug mt-0.5">{copy.description}</p>
                    </div>
                    <span className="sm:mt-auto flex items-center gap-1 text-[14px] font-black uppercase tracking-wide text-pg-sky-ink">
                      <span className="max-sm:hidden">{hub.practice}</span>
                      <MaterialIcon name="arrow_forward" size={20} />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <HubGuide guide={HUB_GUIDES.kanji} />
        </div>

        <aside className="pg-hub-rail">
          <section className="pg-panel" aria-labelledby="kanji-hub-review">
            <h2 id="kanji-hub-review" className="pg-panel-title text-[17px]">
              <MaterialIcon name="replay" size={24} className="text-pg-beak-ink" />
              {hub.reviewTitle}
            </h2>
            {stats.weak > 0 ? (
              <p className="text-[15px] font-bold text-foreground">
                <strong className="text-[28px] font-black text-pg-beak-ink tabular-nums">{stats.weak}</strong>
                {hub.weakToReview}
              </p>
            ) : (
              <p className="text-[14px] font-semibold text-(--color-text-secondary)">{hub.reviewEmpty}</p>
            )}
            <Link href="/kanji/revisar" className="pg-btn pg-btn-small pg-btn-block" data-testid="kanji-hub-review">
              {hub.review}
            </Link>
          </section>

          <Link href="/vocabulario" className="pg-card-link flex items-center gap-3 p-4 mb-1" data-testid="kanji-hub-vocabulary">
            <span className="pg-icon-box" data-tone="beak">
              <MaterialIcon name="menu_book" filled size={24} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[16px] font-black text-foreground leading-tight">{hub.vocabularyTitle}</span>
              <span className="block text-[13px] font-semibold text-(--color-text-secondary) mt-0.5">{hub.vocabularyText}</span>
            </span>
            <MaterialIcon name="arrow_forward" size={20} className="text-pg-sky-ink flex-shrink-0" />
          </Link>
        </aside>
      </div>
    </div>
  );
}
