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
  const review = useStrings().kana.review;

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
      <PageHeader title={review.title} description={review.description} color="#F59F00" />

      <div className="max-w-6xl mx-auto px-5 lg:px-10 py-8 space-y-8">
        <KanaSubNav />

        <AdSlot slot="banner" />

        <section className="bg-card border border-border rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h2 className="font-heading text-lg font-bold text-foreground">
                {review.weakTitle}<span className="text-(--color-text-secondary) font-normal text-base">({weakItems.length})</span>
              </h2>
              <p className="text-xs text-(--color-text-secondary) mt-0.5">
                {review.weakRule}
              </p>
            </div>
            {weakItems.length > 0 && (
              <button
                onClick={handlePracticeWeak}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium flex-shrink-0"
                data-testid="kana-review-practice-weak-btn"
              >
                <MaterialIcon name="bolt" filled size={16} />
                {review.practiceNow}
              </button>
            )}
          </div>
          {weakItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">{review.weakEmpty}</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {weakItems.slice(0, DISPLAY_LIMIT).map(item => {
                const charStats = getKanaCharacterStats(item.id);
                return (
                  <div key={item.id} className="flex flex-col items-center gap-1">
                    <KanaCharacterCard character={item.character} romaji={item.romaji} showRomaji size="sm" />
                    <p className="text-xs font-medium" style={{ color: '#E5484D' }}>{charStats.accuracy}%</p>
                  </div>
                );
              })}
              {weakItems.length > DISPLAY_LIMIT && (
                <div className="flex items-center justify-center text-sm text-muted-foreground px-3">
                  +{weakItems.length - DISPLAY_LIMIT}{review.moreSuffix}
                </div>
              )}
            </div>
          )}
        </section>

        <section className="bg-card border border-border rounded-2xl p-5 sm:p-6 space-y-3">
          <div>
            <h2 className="font-heading text-lg font-bold text-foreground">
              {review.neverSeenTitle}<span className="text-(--color-text-secondary) font-normal text-base">({neverSeenItems.length})</span>
            </h2>
            <p className="text-xs text-(--color-text-secondary) mt-0.5">{review.neverSeenRule}</p>
          </div>
          {neverSeenItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">{review.neverSeenEmpty}</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {neverSeenItems.slice(0, DISPLAY_LIMIT).map(item => (
                <KanaCharacterCard key={item.id} character={item.character} romaji={item.romaji} showRomaji size="sm" />
              ))}
              {neverSeenItems.length > DISPLAY_LIMIT && (
                <div className="flex items-center justify-center text-sm text-muted-foreground px-3">
                  +{neverSeenItems.length - DISPLAY_LIMIT}{review.moreSuffix}
                </div>
              )}
            </div>
          )}
        </section>

        <section className="bg-card border border-border rounded-2xl p-5 sm:p-6 space-y-3">
          <div>
            <h2 className="font-heading text-lg font-bold text-foreground">
              {review.masteredTitle}<span className="text-(--color-text-secondary) font-normal text-base">({masteredItems.length})</span>
            </h2>
            <p className="text-xs text-(--color-text-secondary) mt-0.5">{review.masteredRule}</p>
          </div>
          {masteredItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">{review.masteredEmpty}</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {masteredItems.slice(0, DISPLAY_LIMIT).map(item => (
                <KanaCharacterCard key={item.id} character={item.character} romaji={item.romaji} showRomaji size="sm" />
              ))}
              {masteredItems.length > DISPLAY_LIMIT && (
                <div className="flex items-center justify-center text-sm text-muted-foreground px-3">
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
