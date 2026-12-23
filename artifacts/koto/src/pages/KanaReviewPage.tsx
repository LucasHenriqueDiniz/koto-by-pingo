import { useEffect, useMemo, type ReactNode } from 'react';
import { useLocation } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { allKana } from '../data/kana';
import type { KanaItem } from '../types/kana';
import { getMasteredKana, getNeverSeenKana, getWeakKana, getKanaCharacterStats } from '../services/progress/progress.local';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { KanaSquare } from '../components/notebook/KanaTable';
import { useKanaMarks, type KanaMarks } from '../hooks/useKanaMarks';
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

  const marks = useKanaMarks(allKana);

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

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pg-page">

        <AdSlot slot="banner" />

        <Section title={review.weakTitle} rule={review.weakRule} empty={review.weakEmpty} items={weakItems} marks={marks} accuracy>
          <button onClick={handlePracticeWeak} type="button" className="pg-btn pg-btn-primary justify-self-start" data-testid="kana-review-practice-weak-btn">
            {review.practiceNow}
            <MaterialIcon name="arrow_forward" size={20} />
          </button>
        </Section>
        <Section title={review.neverSeenTitle} rule={review.neverSeenRule} empty={review.neverSeenEmpty} items={neverSeenItems} marks={marks} />
        <Section title={review.masteredTitle} rule={review.masteredRule} empty={review.masteredEmpty} items={masteredItems} marks={marks} />
      </div>
    </div>
  );
}

interface SectionProps {
  title: string;
  rule: string;
  empty: string;
  items: KanaItem[];
  marks: KanaMarks;
  /** How often each one was right, in the place of the reading. */
  accuracy?: boolean;
  /** What to do with them, when there are any. */
  children?: ReactNode;
}

/** The kana in one state, as squares of the notebook. */
function Section({ title, rule, empty, items, marks, accuracy = false, children }: SectionProps) {
  const more = useStrings().kana.review.moreSuffix;
  return (
    <section className="grid grid-cols-[minmax(0,1fr)] gap-4">
      <div>
        <h2 className="pg-section-title">
          {title}<span className="font-hand font-semibold text-pg-red-ink">({items.length})</span>
        </h2>
        <p className="text-(--color-text-secondary)">{rule}</p>
      </div>
      {items.length === 0 ? (
        <p>{empty}</p>
      ) : (
        <ul className="nb-strip">
          {items.slice(0, DISPLAY_LIMIT).map(item => (
            <li key={item.id}>
              <span className="nb-cell" data-state={marks[item.id].state} data-wide={[...item.character].length > 1 || undefined}>
                <KanaSquare kana={item} mark={marks[item.id]} reading={false} />
                <span className="nb-reading">
                  {item.romaji}
                  {accuracy && <b className="text-pg-red-ink"> {getKanaCharacterStats(item.id).accuracy}%</b>}
                </span>
              </span>
            </li>
          ))}
          {items.length > DISPLAY_LIMIT && <li className="self-center px-3 whitespace-nowrap">+{items.length - DISPLAY_LIMIT}{more}</li>}
        </ul>
      )}
      {items.length > 0 && children}
    </section>
  );
}
