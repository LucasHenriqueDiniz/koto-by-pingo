import { useEffect, useMemo } from 'react';
import { useLocation } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { kanji as allKanji } from '../data/kanji';
import type { KanjiItem } from '../types/kanji';
import { getMasteredKanji, getNeverSeenKanji, getWeakKanji, getKanjiCharacterStats } from '../services/progress/progress.local';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { KanjiSubNav } from '../components/kanji/KanjiSubNav';
import { PageHeader } from '../components/ui/PageHeader';
import { AdSlot } from '../components/ads/AdSlot';
import { updatePageSEO } from '../utils/seo';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { meaningIn } from '../strings/locale';

const DISPLAY_LIMIT = 24;

function resolveItems(ids: string[]): KanjiItem[] {
  const map = new Map(allKanji.map(k => [k.id, k]));
  return ids.map(id => map.get(id)).filter((k): k is KanjiItem => !!k);
}

function MiniCard({ item }: { item: KanjiItem }) {
  const { locale } = useLocale();
  return (
    <div className="flex flex-col items-center justify-center w-20 h-20 rounded-[18px] border-2 border-pg-line-2 bg-(--pg-surface) shadow-[0_3px_0_var(--pg-line-2)]" data-testid="kanji-character-card">
      <span className="text-3xl font-medium font-japanese">{item.character}</span>
      <span className="text-[11px] font-bold text-(--color-text-secondary) mt-0.5 text-center px-1 truncate w-full">{meaningIn(item, locale)}</span>
    </div>
  );
}

export function KanjiReviewPage() {
  const [, setLocation] = useLocation();
  const [, setOnlyWeak] = useLocalStorage('kanji_only_weak', false);
  const strings = useStrings();
  const review = strings.kanji.review;

  useEffect(() => {
    updatePageSEO(review.seoTitle, review.seoDescription);
  }, [review.seoTitle, review.seoDescription]);

  const allIds = useMemo(() => allKanji.map(k => k.id), []);
  const weakItems = useMemo(() => resolveItems(getWeakKanji(allIds, 100)), [allIds]);
  const neverSeenItems = useMemo(() => resolveItems(getNeverSeenKanji(allIds)), [allIds]);
  const masteredItems = useMemo(() => resolveItems(getMasteredKanji(allIds)), [allIds]);

  const handlePracticeWeak = () => {
    setOnlyWeak(true);
    setLocation('/kanji/treinar');
  };

  return (
    <div>
      <PageHeader
        title={review.title}
        description={review.description}
        crumbs={[
          { label: strings.common.nav.home, href: '/' },
          { label: strings.common.nav.kanji, href: '/kanji' },
          { label: strings.kanji.subNav.review },
        ]}
      />

      <KanjiSubNav />

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-page">

        <AdSlot slot="banner" />

        <section className="pg-panel">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h2 className="pg-panel-title">
                {`${review.weakTitle} `}<span className="text-(--color-text-secondary) font-bold text-base"> ({weakItems.length})</span>
              </h2>
              <p className="text-[14px] font-semibold text-(--color-text-secondary) mt-1">
                {review.weakRule}
              </p>
            </div>
            {weakItems.length > 0 && (
              <button
                onClick={handlePracticeWeak}
                className="pg-btn pg-btn-primary pg-btn-small flex-shrink-0"
                data-testid="kanji-review-practice-weak-btn"
              >
                <MaterialIcon name="bolt" filled size={16} />
                {review.practiceNow}
              </button>
            )}
          </div>
          {weakItems.length === 0 ? (
            <p className="text-[15px] font-semibold text-(--color-text-secondary)">{review.weakEmpty}</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {weakItems.slice(0, DISPLAY_LIMIT).map(item => {
                const charStats = getKanjiCharacterStats(item.id);
                return (
                  <div key={item.id} className="flex flex-col items-center gap-1">
                    <MiniCard item={item} />
                    <p className="text-xs font-medium" >{charStats.accuracy}%</p>
                  </div>
                );
              })}
              {weakItems.length > DISPLAY_LIMIT && (
                <div className="flex items-center justify-center text-[14px] font-extrabold text-(--color-text-secondary) px-3">
                  +{weakItems.length - DISPLAY_LIMIT}{review.more}
                </div>
              )}
            </div>
          )}
        </section>

        <section className="pg-panel">
          <div>
            <h2 className="pg-panel-title">
              {`${review.neverSeenTitle} `}<span className="text-(--color-text-secondary) font-bold text-base"> ({neverSeenItems.length})</span>
            </h2>
            <p className="text-[14px] font-semibold text-(--color-text-secondary) mt-1">{review.neverSeenRule}</p>
          </div>
          {neverSeenItems.length === 0 ? (
            <p className="text-[15px] font-semibold text-(--color-text-secondary)">{review.neverSeenEmpty}</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {neverSeenItems.slice(0, DISPLAY_LIMIT).map(item => (
                <MiniCard key={item.id} item={item} />
              ))}
              {neverSeenItems.length > DISPLAY_LIMIT && (
                <div className="flex items-center justify-center text-[14px] font-extrabold text-(--color-text-secondary) px-3">
                  +{neverSeenItems.length - DISPLAY_LIMIT}{review.more}
                </div>
              )}
            </div>
          )}
        </section>

        <section className="pg-panel">
          <div>
            <h2 className="pg-panel-title">
              {`${review.masteredTitle} `}<span className="text-(--color-text-secondary) font-bold text-base"> ({masteredItems.length})</span>
            </h2>
            <p className="text-[14px] font-semibold text-(--color-text-secondary) mt-1">{review.masteredRule}</p>
          </div>
          {masteredItems.length === 0 ? (
            <p className="text-[15px] font-semibold text-(--color-text-secondary)">{review.masteredEmpty}</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {masteredItems.slice(0, DISPLAY_LIMIT).map(item => (
                <MiniCard key={item.id} item={item} />
              ))}
              {masteredItems.length > DISPLAY_LIMIT && (
                <div className="flex items-center justify-center text-[14px] font-extrabold text-(--color-text-secondary) px-3">
                  +{masteredItems.length - DISPLAY_LIMIT}{review.more}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
