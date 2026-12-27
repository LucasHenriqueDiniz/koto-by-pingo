import { useEffect, useState, type CSSProperties } from 'react';
import { Link } from 'wouter';
import { Art } from '@/components/scene/Art';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useLocale, useStrings } from '@/contexts/LocaleContext';
import { stepHref } from '@/data/path';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { PathLevel } from '@/types/path';
import { PLACES } from './places';
import { sceneOf } from './scenes';
import { Lantern } from './Lantern';
import { StepGlyph } from './StepGlyph';
import { StepTitle } from './StepTitle';
import { LitRoad, PingoOnRoad } from './TripMap';
import { usePingoWalk } from './usePingoWalk';
import type { PathView } from './usePathView';

const GATE = 'gate';

/**
 * The ground of a level: its road on the drawing of the place, each step an object beside it, the gate at the end and
 * Pingo where the learner is. When a step was done since the last visit, he walks to the next.
 */
export function PlaceRoad({ level, view }: { level: PathLevel; view: PathView }) {
  const t = useStrings().path;
  const { locale } = useLocale();
  const { art } = PLACES[level.id];
  const { wide, narrow } = sceneOf(level.id);
  const count = level.steps.length;
  const complete = view.isComplete(level);
  const current = view.next?.level.id === level.id ? level.steps.indexOf(view.next.step) : -1;
  // After the last step he waits at the gate, until the learner goes on to the next place.
  const [seen] = useLocalStorage('path_pingo', '');
  const at = current >= 0 ? current : complete && seen.startsWith(`${level.id}/`) ? count : undefined;
  const { pingo, walking, walked } = usePingoWalk({
    roads: { wide: wide.road, narrow: narrow.road },
    to: at,
    nameOf: stop => `${level.id}/${level.steps[stop]?.id ?? GATE}`,
    stopOf: name => {
      const [place, step] = name.split('/');
      if (place !== level.id) return PLACE_ORDER.indexOf(place) < PLACE_ORDER.indexOf(level.id) ? -1 : undefined;
      if (step === GATE) return count;
      return level.steps.findIndex(({ id }) => id === step);
    },
    follow: true,
  });

  // Whoever is already on the way arrives where they stopped. Coming from the map, the page shows the place first.
  const [resuming] = useState(() => !walked && current > 0);
  useEffect(() => {
    if (!resuming) return;
    const step = pingo.current?.parentElement?.querySelector('[aria-current="step"]');
    const travelling = document.documentElement.dataset.trip !== undefined;
    const go = () => step?.scrollIntoView({ block: 'center', behavior: travelling ? 'smooth' : 'instant' });
    if (!travelling) return go();
    const timer = window.setTimeout(go, 650);
    return () => window.clearTimeout(timer);
  }, [resuming, pingo]);

  const point = (n: number[], w: number[]) => ({ '--xn': n[0], '--yn': n[1], '--xw': w[0], '--yw': w[1], '--side': n[0] < 195 ? -1 : 1 }) as CSSProperties;
  const stand = at === undefined ? undefined : point(narrow.steps[at] ?? narrow.gate, wide.steps[at] ?? wide.gate);
  // Nothing is lit before the first step is done.
  const reached = complete ? count + 1 : current > 0 ? current + 1 : 0;
  const files = { '--dn': `url(/art/trip-${art}-narrow.svg)`, '--nn': `url(/art/trip-${art}-narrow-night.svg)`, '--dw': `url(/art/trip-${art}-wide.svg)`, '--nw': `url(/art/trip-${art}-wide-night.svg)` } as CSSProperties;

  return (
    <div className="pl-ground" style={{ '--hn': narrow.h, '--hw': wide.h } as CSSProperties}>
      <div className="pl-rail">
        <span aria-hidden="true" className="pl-soil" style={files} />
        <LitRoad roads={{ wide: wide.road, narrow: narrow.road }} heights={{ wide: wide.h, narrow: narrow.h }} reached={reached} />
        {(['narrow', 'wide'] as const).map(size => (
          <div key={size} aria-hidden="true" className="pl-life" data-view={size}>
            {(size === 'wide' ? wide : narrow).movers.map(([what, x, y, width], i) => (
              <span key={i} className={`life life-${what}`} style={{ '--x': x, '--y': y, '--i': i, '--w': width } as CSSProperties}><Art name={`fly-${what}`} /></span>
            ))}
          </div>
        ))}
        <ol>
          {level.steps.map((step, i) => {
            const stepDone = view.isDone(step);
            const isCurrent = i === current;
            const status = view.statuses[step.id];
            // Under the name, only what the drawing does not say: how far a step went, not that it is a lesson.
            const detail = status?.testedOut || status?.addedBehind || status?.bestScore !== undefined || (step.kind === 'kana' && !stepDone && (isCurrent || view.isStarted(step))) ? view.detailOf(step) : '';
            return (
              <li key={step.id} className="pl-step" data-state={isCurrent ? 'current' : stepDone ? 'done' : 'ahead'} data-side={narrow.steps[i][0] < 195 ? 'left' : 'right'} style={point(narrow.steps[i], wide.steps[i])}>
                <Link href={stepHref(level.id, step.id)} aria-current={isCurrent ? 'step' : undefined} data-testid={`path-step-${step.id}`}>
                  <span className="pl-lamp">
                    <Lantern place={art} on={stepDone || isCurrent}><StepGlyph step={step} /></Lantern>
                    {stepDone && <span className="jr-tick"><MaterialIcon name="check" size={18} /></span>}
                  </span>
                  <span className="pl-name">
                    {isCurrent && <b className="jr-here">{t.page.youAreHere}</b>}
                    <strong><span className="pl-number">{level.badge}.{i + 1}</span> <StepTitle text={step.title[locale]} /></strong>
                    {detail && <small>{detail}</small>}
                    <span className="sr-only">. {stepDone ? t.status.done : isCurrent ? t.status.next : t.status.todo}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
        <div className="pl-gate" data-done={complete || undefined} style={point(narrow.gate, wide.gate)}>
          <Art name={complete ? 'arrival-on' : 'arrival-off'} />
          {complete && at === count && !walking && <span className="pl-party">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ '--i': i } as CSSProperties} />)}</span>}
          <p>{complete ? t.page.placeDone(level.title[locale]) : t.page.placeLeft(view.leftIn(level))}</p>
        </div>
        {stand && <PingoOnRoad ref={pingo} walking={walking} at={stand} party={at === count} />}
      </div>
    </div>
  );
}

const PLACE_ORDER = Object.keys(PLACES);
