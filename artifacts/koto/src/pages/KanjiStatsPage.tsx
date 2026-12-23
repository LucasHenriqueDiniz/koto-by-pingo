import { useEffect, useState } from 'react';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { getKanjiStats, getKanjiLevelStats, resetKanjiProgress } from '../services/progress/progress.local';
import { KanjiSubNav } from '../components/kanji/KanjiSubNav';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { ProgressBar } from '../components/ui/ProgressBar';
import { AdSlot } from '../components/ads/AdSlot';
import { updatePageSEO } from '../utils/seo';
import { accuracyTone } from '../constants/tones';
import { useStrings } from '../contexts/LocaleContext';

export function KanjiStatsPage() {
  const [stats, setStats] = useState(() => getKanjiStats());
  const [levelStats, setLevelStats] = useState(() => getKanjiLevelStats());
  const [confirmReset, setConfirmReset] = useState(false);
  const strings = useStrings();
  const copy = strings.kanji.stats;

  useEffect(() => {
    updatePageSEO(copy.seoTitle, copy.seoDescription);
  }, [copy.seoTitle, copy.seoDescription]);

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    resetKanjiProgress();
    setStats(getKanjiStats());
    setLevelStats(getKanjiLevelStats());
    setConfirmReset(false);
  };

  return (
    <div>
      <PageHeader
        title={copy.title}
        description={copy.description}
        crumbs={[
          { label: strings.common.nav.home, href: '/' },
          { label: strings.common.nav.kanji, href: '/kanji' },
          { label: strings.kanji.subNav.stats },
        ]}
      />

      <KanjiSubNav />

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pg-page">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard label={copy.total} value={stats.total} icon="language" tone="sky" />
          <StatCard label={copy.seen} value={stats.seen} icon="visibility" tone="grape" />
          <StatCard label={copy.mastered} value={stats.mastered} icon="star" iconFilled tone="beak" />
          <StatCard label={copy.weak} value={stats.weak} icon="warning" tone="red" />
        </div>

        <section className="pg-panel">
          <h2 className="pg-panel-title">
            <MaterialIcon name="bar_chart" size={26} className="text-pg-red" />
            {copy.accuracyByLevel}</h2>
          <div className="space-y-4">
            {levelStats.map(l => (
              <div key={l.level}>
                <div className="flex justify-between gap-3 text-[14px] mb-1.5">
                  <span className="font-extrabold text-foreground">{l.level}</span>
                  <span className="font-bold text-(--color-text-secondary) tabular-nums">
                    {l.attempts > 0 ? `${l.correct}/${l.attempts} — ${l.accuracy}%` : copy.noData}
                  </span>
                </div>
                <ProgressBar value={l.accuracy} tone={accuracyTone(l.accuracy)} label={l.level} />
              </div>
            ))}
          </div>
        </section>

        <AdSlot slot="banner" />

        <section className="pg-card p-5 sm:p-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-[16px] font-black text-foreground">{copy.resetTitle}</p>
              <p className="text-[14px] font-semibold text-(--color-text-secondary) mt-0.5">{copy.resetText}</p>
            </div>
            <div className="flex items-center gap-2">
              {confirmReset && (
                <button
                  onClick={() => setConfirmReset(false)}
                  className="pg-btn pg-btn-small pg-btn-ghost"
                  data-testid="cancel-reset-kanji-progress-btn"
                >
                  {copy.cancel}
                </button>
              )}
              <button
                onClick={handleReset}
                className={`pg-btn pg-btn-small ${confirmReset ? 'pg-btn-danger' : ''}`}
                data-testid="reset-kanji-progress-btn"
              >
                <MaterialIcon name="restart_alt" size={18} />
                {confirmReset ? copy.confirmReset : copy.reset}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
