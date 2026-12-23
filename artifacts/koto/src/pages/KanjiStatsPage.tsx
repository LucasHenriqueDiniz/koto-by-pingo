import { useEffect, useMemo, useState } from 'react';
import { kanji } from '../data/kanji';
import { getKanjiCharacterStats, getKanjiStats, getKanjiLevelStats, getWeakKanji, resetKanjiProgress } from '../services/progress/progress.local';
import { useKanjiMarks } from '../hooks/useKanjiMarks';
import { KanjiSubNav } from '../components/kanji/KanjiSubNav';
import { KanjiStrip } from '../components/notebook/KanjiTable';
import { ResetRow, StatsBody } from '../components/progress/StatsBody';
import { PageHeader } from '../components/ui/PageHeader';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { updatePageSEO } from '../utils/seo';
import { useStrings } from '../contexts/LocaleContext';

/** The most missed kanji shown beside the bars. */
const WEAK_SHOWN = 10;

const kanjiById = new Map(kanji.map(item => [item.id, item]));

export function KanjiStatsPage() {
  /** Counts the resets, so the numbers are read again. */
  const [revision, setRevision] = useState(0);
  const strings = useStrings();
  const t = strings.kanji;
  const copy = t.stats;

  useEffect(() => {
    updatePageSEO(copy.seoTitle, copy.seoDescription);
  }, [copy.seoTitle, copy.seoDescription]);

  const { stats, levels, weak } = useMemo(() => ({
    stats: getKanjiStats(),
    levels: getKanjiLevelStats(),
    weak: getWeakKanji(kanji.map(item => item.id), WEAK_SHOWN).map(id => kanjiById.get(id)!),
  }), [revision]);
  const marks = useKanjiMarks(weak);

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
        <StatsBody
          figures={[
            { value: stats.total, label: copy.total },
            { value: stats.seen, label: copy.seen },
            { value: stats.mastered, label: copy.mastered },
            { value: stats.weak, label: copy.weak },
          ]}
          accuracy={{ title: copy.accuracyByLevel, noData: copy.noData, rows: levels.map(level => ({ ...level, id: level.level, label: level.level })) }}
          weak={{
            title: t.hub.reviewTitle,
            empty: t.hub.reviewEmpty,
            link: t.hub.review,
            href: '/kanji/revisar',
            count: weak.length,
            squares: (
              <ul className="nb-table nb-table-words w-full max-w-[520px]">
                <KanjiStrip items={weak} marks={marks} extra={item => <b className="text-pg-red-ink">{getKanjiCharacterStats(item.id).accuracy}%</b>} />
              </ul>
            ),
          }}
        />

        <ResetRow
          title={copy.resetTitle}
          text={copy.resetText}
          reset={copy.reset}
          confirm={copy.confirmReset}
          cancel={copy.cancel}
          onReset={() => { resetKanjiProgress(); setRevision(n => n + 1); }}
          testIdPrefix="reset-kanji-progress"
        />
        <EndOfPageAd />
      </div>
    </div>
  );
}
