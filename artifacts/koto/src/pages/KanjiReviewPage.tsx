import { useEffect, useMemo, type ReactNode } from 'react';
import { useLocation } from 'wouter';
import { PageTop, Sheet, Surface, type TapeColour } from '../components/kit';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { kanji as allKanji } from '../data/kanji';
import type { KanjiItem } from '../types/kanji';
import { getMasteredKanji, getNeverSeenKanji, getWeakKanji, getKanjiCharacterStats } from '../services/progress/progress.local';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useKanjiMarks, type KanjiMarks } from '../hooks/useKanjiMarks';
import { KanjiSubNav } from '../components/kanji/KanjiSubNav';
import { KanjiStrip } from '../components/notebook/KanjiTable';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { NothingHere } from '../components/practice/NothingHere';
import { updatePageSEO } from '../utils/seo';
import { useStrings } from '../contexts/LocaleContext';

const DISPLAY_LIMIT = 24;

function resolveItems(ids: string[]): KanjiItem[] {
  const map = new Map(allKanji.map(k => [k.id, k]));
  return ids.map(id => map.get(id)).filter((k): k is KanjiItem => !!k);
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
  const marks = useKanjiMarks(allKanji);

  const handlePracticeWeak = () => {
    setOnlyWeak(true);
    setLocation('/kanji/treinar');
  };

  return (
    <div className="k-page">
      <PageTop
        title={review.title}
        lead={review.description}
        crumbs={[
          { label: strings.common.nav.home, href: '/' },
          { label: strings.common.nav.kanji, href: '/kanji' },
          { label: strings.kanji.subNav.review },
        ]}
        pose="happy"
      />

      <KanjiSubNav />

      <Surface on="floor" last>
        <Section tape="red" title={review.weakTitle} rule={review.weakRule} empty={review.weakEmpty} items={weakItems} marks={marks} accuracy>
          <button type="button" onClick={handlePracticeWeak} className="pg-btn pg-btn-primary justify-self-start" data-testid="kanji-review-practice-weak-btn">
            {review.practiceNow}
            <MaterialIcon name="arrow_forward" size={20} />
          </button>
        </Section>
        <Section tape="blue" title={review.neverSeenTitle} rule={review.neverSeenRule} empty={review.neverSeenEmpty} items={neverSeenItems} marks={marks} />
        <Section tape="gold" title={review.masteredTitle} rule={review.masteredRule} empty={review.masteredEmpty} items={masteredItems} marks={marks} />
        <EndOfPageAd />
      </Surface>
    </div>
  );
}

interface SectionProps {
  tape: TapeColour;
  title: string;
  rule: string;
  empty: string;
  items: KanjiItem[];
  marks: KanjiMarks;
  /** How often each one was right, after its meaning. */
  accuracy?: boolean;
  /** What to do with them, when there are any. */
  children?: ReactNode;
}

/** The kanji in one state, as squares of the notebook. */
function Section({ tape, title, rule, empty, items, marks, accuracy = false, children }: SectionProps) {
  const more = useStrings().kanji.review.more;
  return (
    <Sheet as="section" tape={tape} className="grid grid-cols-[minmax(0,1fr)] gap-4">
      <div>
        <h2 className="pg-section-title">
          {title} <span className="font-hand text-pg-red-ink">({items.length})</span>
        </h2>
        <p className="text-(--color-text-secondary)">{rule}</p>
      </div>
      {items.length === 0 ? (
        <NothingHere pose={accuracy ? 'celebrate' : 'happy'}>{empty}</NothingHere>
      ) : (
        <ul className="nb-strip" data-words>
          <KanjiStrip
            items={items.slice(0, DISPLAY_LIMIT)}
            marks={marks}
            extra={accuracy ? kanji => <b className="text-pg-red-ink">{getKanjiCharacterStats(kanji.id).accuracy}%</b> : undefined}
          />
        </ul>
      )}
      {items.length > DISPLAY_LIMIT && <p>+{items.length - DISPLAY_LIMIT}{more}</p>}
      {items.length > 0 && children}
    </Sheet>
  );
}
