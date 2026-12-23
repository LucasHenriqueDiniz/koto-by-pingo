import { useEffect } from 'react';
import { Link, useParams } from 'wouter';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { Sheet, Surface } from '../components/kit';
import { LevelTools } from '../components/path/LevelTools';
import { PlaceRoad } from '../components/path/PlaceRoad';
import { GoOn, LEVELS, PlacesBar } from '../components/path/PlacesBar';
import { PLACES } from '../components/path/places';
import { usePathView } from '../components/path/usePathView';
import { NARROW, WIDE } from '../components/path/scenes';
import { Art, artOf, askFirst } from '../components/scene/Art';
import { Drift, StillButton } from '../components/scene/Life';
import { prepareOnApproach } from '../components/scene/travel';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { levelHref } from '../data/path';
import { usePageSEO } from '../hooks/usePageSEO';
import type { PathLevel } from '../types/path';

/** A level of the path as a place of the journey: its view, the road with its steps and the way to the next. */
export function PathLevelPage() {
  const { level: id } = useParams<{ level: string }>();
  const t = useStrings().path;
  const { locale } = useLocale();
  const level = LEVELS.find(item => item.id === id);
  usePageSEO(level ? t.level.seoTitle[level.id] : t.level.notFoundTitle, level?.summary[locale], { notFound: !level });

  if (!level) {
    return (
      <div className="max-w-md mx-auto px-[var(--pg-gutter)] py-16 text-center grid justify-items-center gap-5">
        <MaterialIcon name="search_off" size={48} className="text-(--color-text-secondary)" />
        <h1 className="pg-h2">{t.level.notFoundTitle}</h1>
        <Link href="/trilha" className="pg-btn pg-btn-primary">
          <MaterialIcon name="arrow_back" size={18} />
          {t.level.map}
        </Link>
      </div>
    );
  }
  // A place of its own for each level: nothing of one stays on screen in the next.
  return <Place key={level.id} level={level} />;
}

function Place({ level }: { level: PathLevel }) {
  const strings = useStrings();
  const t = strings.path;
  const { locale } = useLocale();
  const view = usePathView();
  useEffect(prepareOnApproach, []);
  const { art, falls } = PLACES[level.id];
  const at = LEVELS.indexOf(level);
  askFirst([`far-${art}`, `near-${art}`]);
  askFirst([`trip-${art}-narrow`], NARROW);
  askFirst([`trip-${art}-wide`], WIDE);
  const done = view.doneIn(level);

  return (
    <div className="pl" data-place={art}>
      {falls.length > 0 && <Drift of={falls} />}
      <PlacesBar view={view} here={level.id} />
      <section className="pl-view">
        <div className="pl-vista" aria-hidden="true">
          <Art name={`far-${art}`} className="pl-far" />
          {art !== 'bamboos' && art !== 'city' && art !== 'gates' && [0, 1].map(i => <Art key={i} name="fly-cloud" className="life pl-cloud" />)}
          <Art name={`near-${art}`} className="pl-near" />
        </div>
        <nav aria-label={strings.common.nav.breadcrumbLabel} className="pl-back">
          <Link href="/trilha" data-testid="path-level-map">
            <MaterialIcon name="arrow_back" size={20} />
            {t.level.map}
          </Link>
        </nav>
        <StillButton className="pl-still" />
        <header className="jr-sign">
          <span aria-hidden="true" className="jr-badge pn">{level.badge}</span>
          <div>
            <h1 className="pn"><span className="sr-only">{t.page.levelLabel(level.badge)}: </span>{level.title[locale]}</h1>
            <p>{level.summary[locale]}</p>
          </div>
          <p className="jr-count">{t.page.levelProgress(done, level.steps.length)}</p>
        </header>
      </section>

      <PlaceRoad level={level} view={view} />
      <GoOn view={view} place="foot" />

      <Surface on="wood" last className="pl-after">
        <nav aria-label={t.level.others} className="pl-others">
          {LEVELS[at + 1] && <Neighbour level={LEVELS[at + 1]} way="next" ready={done === level.steps.length} />}
          {LEVELS[at - 1] && <Neighbour level={LEVELS[at - 1]} way="previous" />}
        </nav>
        {level.tools.length > 0 && <Sheet className="pl-tools"><LevelTools level={level} /></Sheet>}
        {t.page.lessonLanguageNote && <Sheet className="max-w-[68ch]"><p>{t.page.lessonLanguageNote}</p></Sheet>}
        <EndOfPageAd />
      </Surface>
    </div>
  );
}

/** The place after this one, or the one before, as seen from the road. */
function Neighbour({ level, way, ready }: { level: PathLevel; way: 'next' | 'previous'; ready?: boolean }) {
  const t = useStrings().path;
  const { locale } = useLocale();
  return (
    <Link href={levelHref(level.id)} className="pl-other" data-way={way} data-ready={ready || undefined} data-testid={`path-level-${way}`}>
      <span aria-hidden="true" className="art pl-other-mark" style={artOf(`mark-${PLACES[level.id].art}`)} />
      <span>
        <small>{way === 'next' ? t.level.next : t.level.previous}</small>
        <strong className="pn">{level.title[locale]}</strong>
      </span>
      <MaterialIcon name={way === 'next' ? 'arrow_forward' : 'arrow_back'} size={28} />
    </Link>
  );
}
