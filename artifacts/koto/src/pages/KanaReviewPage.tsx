import { useEffect, useMemo } from 'react';
import { useLocation } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { allKana } from '../data/kana';
import type { KanaItem } from '../types/kana';
import { getMasteredKana, getNeverSeenKana, getWeakKana, getKanaCharacterStats } from '../services/progress/progress.local';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { KanaCharacterCard } from '../components/kana/KanaCharacterCard';
import { KanaSubNav } from '../components/kana/KanaSubNav';
import { PageHeader } from '../components/ui/PageHeader';
import { AdSlot } from '../components/ads/AdSlot';
import { updatePageSEO } from '../utils/seo';
import { useStrings } from '../contexts/LocaleContext';

const DISPLAY_LIMIT = 24;

function resolveItems(ids: string[]): KanaItem[] {
  const map = new Map(allKana.map(k => [k.id, k]));
  return ids.map(id => map.get(id)).filter((k): k is KanaItem => !!k);
}

export function KanaReviewPage() {
  const [, setLocation] = useLocation();
  const [, setOnlyWeak] = useLocalStorage('kana_only_weak', false);
  const strings = useStrings();
  const review = strings.kana.review;

  useEffect(() => {
    updatePageSEO(review.seoTitle, review.seoDescription);
  }, [review]);

  const allIds = useMemo(() => allKana.map(k => k.id), []);
  const weakItems = useMemo(() => resolveItems(getWeakKana(allIds, 100)), [allIds]);
  const neverSeenItems = useMemo(() => resolveItems(getNeverSeenKana(allIds)), [allIds]);
  const masteredItems = useMemo(() => resolveItems(getMasteredKana(allIds)), [allIds]);

  const handlePracticeWeak = () => {
    setOnlyWeak(true);
    setLocation('/kana/treinar');
  };

  return (
    <div>
      <PageHeader
        title={review.title}
        description={review.description}
        crumbs={[
          { label: strings.common.nav.home, href: '/' },
          { label: strings.common.nav.kana, href: '/kana' },
          { label: strings.kana.subNav.review },
        ]}
      />

      <KanaSubNav />

      <div className="max-w-6xl mx-auto px-5 lg:px-10 pg-page">

        <AdSlot slot="banner" />

        <section className="pg-panel">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h2 className="pg-panel-title">
                {review.weakTitle}<span className="text-(--color-text-secondary) font-bold text-base"> ({weakItems.length})</span>
              </h2>
              <p className="text-[14px] font-semibold text-(--color-text-secondary) mt-1">
                {review.weakRule}
              </p>
            </div>
            {weakItems.length > 0 && (
              <button
                onClick={handlePracticeWeak}
                className="pg-btn pg-btn-primary pg-btn-small flex-shrink-0"
                data-testid="kana-review-practice-weak-btn"
              >
                <MaterialIcon name="bolt" filled size={16} />
                {review.practiceNow}
              </button>
            )}
          </div>
          {weakItems.length === 0 ? (
            <p className="text-[15px] font-semibold text-(--color-text-secondary)">{review.weakEmpty}</p>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {weakItems.slice(0, DISPLAY_LIMIT).map(item => {
                const charStats = getKanaCharacterStats(item.id);
                return (
                  <div key={item.id} className="flex flex-col items-center gap-1">
                    <KanaCharacterCard character={item.character} romaji={item.romaji} showRomaji size="xs" />
                    <p className="text-[13px] font-black text-pg-red-ink tabular-nums">{charStats.accuracy}%</p>
                  </div>
                );
              })}
              {weakItems.length > DISPLAY_LIMIT && (
                <div className="flex items-center justify-center text-[14px] font-extrabold text-(--color-text-secondary) px-3">
                  +{weakItems.length - DISPLAY_LIMIT}{review.moreSuffix}
                </div>
              )}
            </div>
          )}
        </section>

        <section className="pg-panel">
          <div>
            <h2 className="pg-panel-title">
              {review.neverSeenTitle}<span className="text-(--color-text-secondary) font-bold text-base"> ({neverSeenItems.length})</span>
            </h2>
            <p className="text-[14px] font-semibold text-(--color-text-secondary) mt-1">{review.neverSeenRule}</p>
          </div>
          {neverSeenItems.length === 0 ? (
            <p className="text-[15px] font-semibold text-(--color-text-secondary)">{review.neverSeenEmpty}</p>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {neverSeenItems.slice(0, DISPLAY_LIMIT).map(item => (
                <KanaCharacterCard key={item.id} character={item.character} romaji={item.romaji} showRomaji size="xs" />
              ))}
              {neverSeenItems.length > DISPLAY_LIMIT && (
                <div className="flex items-center justify-center text-[14px] font-extrabold text-(--color-text-secondary) px-3">
                  +{neverSeenItems.length - DISPLAY_LIMIT}{review.moreSuffix}
                </div>
              )}
            </div>
          )}
        </section>

        <section className="pg-panel">
          <div>
            <h2 className="pg-panel-title">
              {review.masteredTitle}<span className="text-(--color-text-secondary) font-bold text-base"> ({masteredItems.length})</span>
            </h2>
            <p className="text-[14px] font-semibold text-(--color-text-secondary) mt-1">{review.masteredRule}</p>
          </div>
          {masteredItems.length === 0 ? (
            <p className="text-[15px] font-semibold text-(--color-text-secondary)">{review.masteredEmpty}</p>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {masteredItems.slice(0, DISPLAY_LIMIT).map(item => (
                <KanaCharacterCard key={item.id} character={item.character} romaji={item.romaji} showRomaji size="xs" />
              ))}
              {masteredItems.length > DISPLAY_LIMIT && (
                <div className="flex items-center justify-center text-[14px] font-extrabold text-(--color-text-secondary) px-3">
                  +{masteredItems.length - DISPLAY_LIMIT}{review.moreSuffix}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
