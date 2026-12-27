import { useEffect, type CSSProperties } from 'react';
import { Link, useParams } from 'wouter';
import { Sheet, Surface } from '../components/kit';
import { PlaceEnd } from '../components/path/PlaceEnd';
import { PlaceRoad } from '../components/path/PlaceRoad';
import { GoOn, LEVELS, PlacesBar } from '../components/path/PlacesBar';
import { PLACES } from '../components/path/places';
import { usePathView } from '../components/path/usePathView';
import { NARROW, WIDE } from '../components/path/scenes';
import { Art, askFirst } from '../components/scene/Art';
import { Drift, StillButton } from '../components/scene/Life';
import { prepareOnApproach } from '../components/scene/travel';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { useLocale, useStrings } from '../contexts/LocaleContext';
import { usePageSEO } from '../hooks/usePageSEO';
import type { PathLevel } from '../types/path';

/** Where the light plays on the lake of the panorama, in its own units: [x, y, width]. */
const SHINE = [[760, 344, 70], [905, 392, 86], [1010, 352, 60], [1090, 410, 92], [1215, 366, 70], [30, 322, 60], [380, 326, 70], [1660, 326, 80], [1420, 322, 60]];

/** A level of the path as a place of the journey: its view, the road with its steps and the way to the next. */
export function PathLevelPage() {
  const { level: id } = useParams<{ level: string }>();
  const t = useStrings().path;
  const { locale } = useLocale();
  const level = LEVELS.find(item => item.id === id);
  usePageSEO(level ? t.level.seoTitle[level.id] : t.level.notFoundTitle, level?.summary[locale], { notFound: !level });

  if (!level) {
    return (
      <div className="k-page">
        <Surface on="wood" last>
          <Sheet className="k-lost">
            <h1 className="pg-h2">{t.level.notFoundTitle}</h1>
            <Link href="/trilha" className="pg-btn pg-btn-primary">
              <MaterialIcon name="arrow_back" size={18} />
              {t.level.map}
            </Link>
          </Sheet>
        </Surface>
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
          {art !== 'bamboos' && art !== 'city' && art !== 'gates' && <div className="pl-clouds">{[0, 1].map(i => <Art key={i} name="fly-cloud" className="life pl-cloud" />)}</div>}
          <Art name={`near-${art}`} className="pl-near" />
          {art === 'lake' && SHINE.map(([x, y, width], i) => <Art key={x} name="fly-ripple" className="life pl-shine" style={{ '--x': x, '--y': y, '--w': width, '--i': i } as CSSProperties} />)}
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

      <PlaceEnd level={level} view={view} />
    </div>
  );
}
