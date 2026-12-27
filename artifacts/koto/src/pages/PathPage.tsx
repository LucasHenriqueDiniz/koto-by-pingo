import { useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Sheet, Surface } from '../components/kit';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { Stamp } from '../components/notebook/Stamp';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { GoOn, LEVELS } from '../components/path/PlacesBar';
import { StepTitle } from '../components/path/StepTitle';
import { TripMap } from '../components/path/TripMap';
import { usePathView } from '../components/path/usePathView';
import { NARROW, WIDE } from '../components/path/scenes';
import { askFirst } from '../components/scene/Art';
import { prepareOnApproach } from '../components/scene/travel';
import { levelHref, stepHref } from '../data/path';
import { usePageSEO } from '../hooks/usePageSEO';
import { useLocale, useStrings } from '../contexts/LocaleContext';

/** The map of the journey: the seven levels as places of an island, and every step of the path by name under it. */
export function PathPage() {
  const t = useStrings().path;
  const nav = useStrings().common.nav;
  const { locale } = useLocale();
  usePageSEO(t.page.seoTitle, t.page.seoDescription);
  const view = usePathView();
  useEffect(prepareOnApproach, []);
  askFirst(['map-narrow'], NARROW);
  askFirst(['map-wide'], WIDE);

  // /trilha#path-level-n5, from when the whole path was one page: that level has its own now.
  const [, navigate] = useLocation();
  useEffect(() => {
    const level = LEVELS.find(({ id }) => window.location.hash === `#path-level-${id}`);
    if (level) navigate(levelHref(level.id), { replace: true });
  }, [navigate]);

  return (
    <>
      <TripMap view={view}>
        <nav aria-label={nav.breadcrumbLabel}>
          <ol className="pg-crumbs">
            <li><Link href="/">{nav.home}</Link></li>
            <li aria-hidden="true">›</li>
            <li><span aria-current="page">{t.page.title}</span></li>
          </ol>
        </nav>
        <h1 className="pn">{t.page.title}</h1>
        <p>{t.page.description}</p>
        {view.next ? <GoOn view={view} place="map" /> : <p className="mp-all-done" data-testid="path-all-done">{t.page.allDone}</p>}
        <p className="mp-total"><b className="pn">{view.totalDone}</b>/{view.steps.length} {t.page.stepsDone}</p>
        {/* For a visitor with no progress: someone who already knows some Japanese should not start at kana. */}
        {!view.started && (
          <Link href="/trilha/nivelamento" className="mp-placement" data-testid="path-placement-banner">
            <strong>{t.placement.banner.title}</strong> <span>{t.placement.banner.cta}</span>
          </Link>
        )}
      </TripMap>
      <GoOn view={view} place="foot" />

      <Surface on="wood" labelledBy="path-index" last className="mp-index">
        <Sheet className="mp-index-note" tape="gold">
          <h2 id="path-index" className="pn">{t.page.index}</h2>
          <p>{t.page.intro}</p>
          {t.page.lessonLanguageNote && <p>{t.page.lessonLanguageNote}</p>}
        </Sheet>
        <div className="mp-levels">
          {LEVELS.map(level => (
            <details key={level.id} open={view.next?.level.id === level.id || undefined}>
              <summary>
                <span className="jr-badge pn" data-level={level.id}>{level.badge}</span>
                <strong>{level.title[locale]}</strong>
                <small>{t.page.levelProgress(view.doneIn(level), level.steps.length)}</small>
                <MaterialIcon name="expand_more" size={26} />
              </summary>
              <p>{level.summary[locale]}</p>
              <ol>
                {level.steps.map((step, i) => (
                  <li key={step.id}>
                    <Link href={stepHref(level.id, step.id)}>
                      <span className="pl-number">{level.badge}.{i + 1}</span>
                      <span><StepTitle text={step.title[locale]} /></span>
                      {view.isDone(step) && <><Stamp className="w-7 h-auto" /><span className="sr-only">{t.status.done}</span></>}
                    </Link>
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </div>
        <EndOfPageAd />
      </Surface>
    </>
  );
}
