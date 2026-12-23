import { useEffect, useState } from 'react';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { getKanaStats, getKanaGroupStats, resetKanaProgress } from '../services/progress/progress.local';
import { KanaSubNav } from '../components/kana/KanaSubNav';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { ProgressBar } from '../components/ui/ProgressBar';
import { AdSlot } from '../components/ads/AdSlot';
import { updatePageSEO } from '../utils/seo';
import { accuracyTone } from '../constants/tones';
import { useStrings } from '../contexts/LocaleContext';

export function KanaStatsPage() {
  const [stats, setStats] = useState(() => getKanaStats());
  const [groupStats, setGroupStats] = useState(() => getKanaGroupStats());
  const [confirmReset, setConfirmReset] = useState(false);
  const strings = useStrings();
  const t = strings.kana;
  const page = t.stats;

  useEffect(() => {
    updatePageSEO(page.seoTitle, page.seoDescription);
  }, [page]);

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    resetKanaProgress();
    setStats(getKanaStats());
    setGroupStats(getKanaGroupStats());
    setConfirmReset(false);
  };

  return (
    <div>
      <PageHeader
        title={page.title}
        description={page.description}
        crumbs={[
          { label: strings.common.nav.home, href: '/' },
          { label: strings.common.nav.kana, href: '/kana' },
          { label: strings.kana.subNav.stats },
        ]}
      />

      <KanaSubNav />

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pg-page">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatCard label={page.total} value={stats.total} icon="menu_book" tone="sky" />
          <StatCard label={page.seen} value={stats.seen} icon="visibility" tone="grape" />
          <StatCard label={page.mastered} value={stats.mastered} icon="star" iconFilled tone="beak" />
          <StatCard label={page.weak} value={stats.weak} icon="warning" tone="red" />
        </div>

        <section className="pg-panel">
          <h2 className="pg-panel-title">
            <MaterialIcon name="bar_chart" size={26} className="text-pg-red" />
            {page.byGroup}</h2>
          <div className="space-y-4">
            {groupStats.map(g => (
              <div key={g.group}>
                <div className="flex justify-between gap-3 text-[14px] mb-1.5">
                  <span className="font-extrabold text-foreground">{t.groups[g.group]}</span>
                  <span className="font-bold text-(--color-text-secondary) tabular-nums">
                    {g.attempts > 0 ? `${g.correct}/${g.attempts} — ${g.accuracy}%` : page.noData}
                  </span>
                </div>
                <ProgressBar value={g.accuracy} tone={accuracyTone(g.accuracy)} label={t.groups[g.group]} />
              </div>
            ))}
          </div>
        </section>

        <AdSlot slot="banner" />

        <section className="pg-card p-5 sm:p-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-[16px] font-black text-foreground">{page.resetTitle}</p>
              <p className="text-[14px] font-semibold text-(--color-text-secondary) mt-0.5">{page.resetDescription}</p>
            </div>
            <div className="flex items-center gap-2">
              {confirmReset && (
                <button
                  onClick={() => setConfirmReset(false)}
                  className="pg-btn pg-btn-small pg-btn-ghost"
                  data-testid="cancel-reset-kana-progress-btn"
                >
                  {page.cancel}
                </button>
              )}
              <button
                onClick={handleReset}
                className={`pg-btn pg-btn-small ${confirmReset ? 'pg-btn-danger' : ''}`}
                data-testid="reset-kana-progress-btn"
              >
                <MaterialIcon name="restart_alt" size={18} />
                {confirmReset ? page.confirmReset : page.reset}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
