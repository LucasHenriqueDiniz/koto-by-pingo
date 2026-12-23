import { useEffect, useMemo, useState } from 'react';
import { allKana } from '../data/kana';
import { getKanaCharacterStats, getKanaStats, getKanaGroupStats, getWeakKana, resetKanaProgress } from '../services/progress/progress.local';
import { useKanaMarks } from '../hooks/useKanaMarks';
import { KanaSubNav } from '../components/kana/KanaSubNav';
import { KanaSquare } from '../components/notebook/KanaTable';
import { ResetRow, StatsBody } from '../components/progress/StatsBody';
import { PageHeader } from '../components/ui/PageHeader';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { updatePageSEO } from '../utils/seo';
import { useStrings } from '../contexts/LocaleContext';

/** The most missed kana shown beside the bars. */
const WEAK_SHOWN = 10;

const kanaById = new Map(allKana.map(kana => [kana.id, kana]));

export function KanaStatsPage() {
  /** Counts the resets, so the numbers are read again. */
  const [revision, setRevision] = useState(0);
  const strings = useStrings();
  const t = strings.kana;
  const page = t.stats;

  useEffect(() => {
    updatePageSEO(page.seoTitle, page.seoDescription);
  }, [page]);

  const { stats, groups, weak } = useMemo(() => ({
    stats: getKanaStats(),
    groups: getKanaGroupStats(),
    weak: getWeakKana(allKana.map(kana => kana.id), WEAK_SHOWN).map(id => kanaById.get(id)!),
  }), [revision]);
  const marks = useKanaMarks(allKana, revision);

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
        <StatsBody
          figures={[
            { value: stats.total, label: page.total },
            { value: stats.seen, label: page.seen },
            { value: stats.mastered, label: page.mastered },
            { value: stats.weak, label: page.weak },
          ]}
          accuracy={{ title: page.byGroup, noData: page.noData, rows: groups.map(group => ({ ...group, id: group.group, label: t.groups[group.group] })) }}
          weak={{
            title: t.hub.reviewTitle,
            empty: t.hub.reviewEmpty,
            link: t.hub.review,
            href: '/kana/revisar',
            count: weak.length,
            squares: (
              <ul className="nb-table w-full max-w-[480px]">
                {weak.map(kana => (
                  <li key={kana.id}>
                    <span className="nb-cell" data-state="weak">
                      <KanaSquare kana={kana} mark={marks[kana.id]} margin={<b className="text-pg-red-ink">{getKanaCharacterStats(kana.id).accuracy}%</b>} />
                    </span>
                  </li>
                ))}
              </ul>
            ),
          }}
        />

        <ResetRow
          title={page.resetTitle}
          text={page.resetDescription}
          reset={page.reset}
          confirm={page.confirmReset}
          cancel={page.cancel}
          onReset={() => { resetKanaProgress(); setRevision(n => n + 1); }}
          testIdPrefix="reset-kana-progress"
        />
        <EndOfPageAd />
      </div>
    </div>
  );
}
