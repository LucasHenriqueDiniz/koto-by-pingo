import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'wouter';
import { Art, artOf } from '@/components/scene/Art';
import { StillButton } from '@/components/scene/Life';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useLocale, useStrings } from '@/contexts/LocaleContext';
import { levelHref } from '@/data/path';
import { LEVELS } from './PlacesBar';
import { PLACES } from './places';
import { MAP } from './scenes';
import { usePingoWalk } from './usePingoWalk';
import type { PathView } from './usePathView';

const spot = (i: number) => ({ '--xn': MAP.narrow.steps[i][0], '--yn': MAP.narrow.steps[i][1], '--xw': MAP.wide.steps[i][0], '--yw': MAP.wide.steps[i][1], '--side': MAP.narrow.steps[i][0] < 195 ? 1 : -1, /* The village is on the shore: he stands on its road. */ ...(i === 0 && { '--by': 142 }) }) as CSSProperties;

/** The whole journey on one island: seven places to open, how far each one is, and Pingo where the learner stopped. */
export function TripMap({ view, children }: { view: PathView; /** The title and the way on, over the sea. */ children: ReactNode }) {
  const t = useStrings().path.page;
  const { locale } = useLocale();
  const now = view.next ? LEVELS.findIndex(level => level.id === view.next.level.id) : undefined;
  const { pingo, walking } = usePingoWalk({
    roads: { wide: MAP.wide.road, narrow: MAP.narrow.road },
    to: now,
    // On the map he is only seen at the door of a place: inside it, the page of the level takes him to his step.
    nameOf: stop => `${LEVELS[stop].id}/`,
    stopOf: name => { const at = LEVELS.findIndex(level => name.startsWith(`${level.id}/`)); return at < 0 ? undefined : at; },
  });

  return (
    <div className="mp" style={{ '--hn': MAP.narrow.h, '--hw': MAP.wide.h } as CSSProperties}>
      <div className="mp-head">{children}</div>
      <div className="mp-rail">
        <span aria-hidden="true" className="mp-soil" style={{ '--dn': 'url(/art/map-narrow.svg)', '--nn': 'url(/art/map-narrow-night.svg)', '--dw': 'url(/art/map-wide.svg)', '--nw': 'url(/art/map-wide-night.svg)' } as CSSProperties} />
        <LitRoad roads={{ wide: MAP.wide.road.slice(0, 7), narrow: MAP.narrow.road.slice(0, 7) }} heights={{ wide: MAP.wide.h, narrow: MAP.narrow.h }} reached={now === undefined ? 7 : now + 1} />
        <div aria-hidden="true" className="mp-life">
          <Art name="side-boat" className="life mp-boat" />
          <Art name="side-boat" className="life mp-boat" />
        </div>
        <ol>
          {LEVELS.map((level, i) => {
            const done = view.doneIn(level);
            const all = level.steps.length;
            const complete = view.isComplete(level);
            return (
              <li key={level.id} className="mp-place" data-place={PLACES[level.id].art} data-state={complete ? 'done' : now === i ? 'current' : 'ahead'} style={spot(i)}>
                <Link href={levelHref(level.id)} data-testid={`path-level-${level.id}`} id={`path-level-${level.id}`}>
                  <span aria-hidden="true" className="art mp-mark" data-mark={level.id} style={artOf(`mark-${PLACES[level.id].art}`)} />
                  <span className="mp-plate">
                    <span className="jr-badge pn"><span className="sr-only">{t.levelLabel(level.badge)}: </span><span aria-hidden="true">{level.badge}</span></span>
                    <strong>{level.title[locale].replace(/^JLPT /, '') === level.badge ? `JLPT ${level.badge}` : level.title[locale]}</strong>
                    <span className="mp-meter" aria-hidden="true"><span style={{ width: `${(done / all) * 100}%` }} /></span>
                    <small>{t.levelProgress(done, all)}</small>
                    {complete && <span className="jr-tick"><MaterialIcon name="check" size={18} /></span>}
                  </span>
                  {now === i && <b className="jr-here">{t.youAreHere}</b>}
                </Link>
              </li>
            );
          })}
        </ol>
        {now !== undefined && <PingoOnRoad ref={pingo} walking={walking} at={spot(now)} />}
      </div>
      <div aria-hidden="true" className="mp-sky">
        {[0, 1].map(i => <Art key={i} name="fly-cloud" className="life mp-cloud" />)}
      </div>
      <StillButton className="mp-still" />
    </div>
  );
}

/** Pingo on the road: hopping on his spot, or walking to it. */
export function PingoOnRoad({ ref, walking, at, party }: { ref: React.Ref<HTMLDivElement>; walking: boolean; at: CSSProperties; party?: boolean }) {
  return (
    <div ref={ref} aria-hidden="true" className="pl-pingo" data-walking={walking || undefined} data-party={party && !walking ? '' : undefined} style={at}>
      <img src={party && !walking ? '/pingo-celebrate-360.webp' : '/pingo-happy-360.webp'} alt="" width={322} height={360} />
    </div>
  );
}

/** The road already walked, in gold over the drawing's own. */
export function LitRoad({ roads, heights, reached }: { roads: { wide: string[]; narrow: string[] }; heights: { wide: number; narrow: number }; /** How many stretches are lit. */ reached: number }) {
  return (
    <>
      {(['narrow', 'wide'] as const).map(view => (
        <svg key={view} aria-hidden="true" className="pl-lit" data-view={view} viewBox={`0 0 ${view === 'wide' ? 1366 : 390} ${heights[view]}`}>
          {roads[view].map((d, i) => <path key={i} d={d} pathLength={1} data-lit={i < reached ? 'on' : 'off'} />)}
        </svg>
      ))}
    </>
  );
}
