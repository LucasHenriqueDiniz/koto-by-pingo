import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'wouter';
import { Art, artOf } from '../scene/Art';
import { MaterialIcon } from '../ui/MaterialIcon';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { PATH_LEVELS, stepHref } from '../../data/path';
import type { PathLevel, PathStep } from '../../types/path';
import { LevelTools } from './LevelTools';
import { PLACES } from './places';
import { narrowRoad, wideRoad, type Road } from './road';
import { StepGlyph } from './StepGlyph';
import type { PathView } from './usePathView';

const LEVELS = PATH_LEVELS.filter(level => level.steps.length > 0);

/**
 * The path as a journey through Japan: each level is a place with its own ground, and each step something by the
 * road (a lantern, a gate, a stone lamp) that lights up when it is done. Pingo stands on the step to do now.
 */
export function Journey({ view, target }: { view: PathView; /** The place the address asks for (`#path-level-n5`). */ target?: string }) {
  const { next } = view;
  const here = useRef<HTMLDivElement>(null);

  // Whoever is already on the way arrives where they stopped, not at the start of the road.
  const [resuming] = useState(() => view.started && !target);
  useEffect(() => {
    if (resuming) here.current?.querySelector('[aria-current="step"] .jr-lamp')?.scrollIntoView({ block: 'center' });
  }, [resuming]);

  return (
    <div className="jr" ref={here}>
      <PlacesBar view={view} />
      {LEVELS.map(level => (
        <PlaceSection key={level.id} level={level} view={view} currentIndex={next?.level.id === level.id ? level.steps.indexOf(next.step) : -1} />
      ))}
      <GoOn view={view} place="foot" />
    </div>
  );
}

/** Where on the whole journey the learner is: the seven places, always on top, each a jump away. */
function PlacesBar({ view }: { view: PathView }) {
  const t = useStrings().path.page;
  const { locale } = useLocale();
  return (
    <nav className="jr-bar" aria-label={t.places}>
      <ol>
        {LEVELS.map(level => {
          const done = view.doneIn(level);
          const current = view.next?.level.id === level.id;
          return (
            <li key={level.id} style={{ '--done': `${Math.round((done / level.steps.length) * 100)}%` } as CSSProperties}>
              <a
                href={`#path-level-${level.id}`}
                aria-current={current || undefined}
                data-done={done === level.steps.length || undefined}
                aria-label={`${t.levelLabel(level.badge)}, ${level.title[locale]}: ${t.levelProgress(done, level.steps.length)}`}
              >
                <Art name={`place-${PLACES[level.id].art}`} />
                <b>{level.badge}</b>
              </a>
            </li>
          );
        })}
      </ol>
      <p><b className="pn">{view.totalDone}</b>/{view.steps.length} <span>{t.stepsDone}</span></p>
      <GoOn view={view} place="bar" />
    </nav>
  );
}

/** The way back in, always at hand: over the tab bar on a phone, in the bar of the places on a computer. */
function GoOn({ view, place }: { view: PathView; place: 'bar' | 'foot' }) {
  const t = useStrings().path;
  const { locale } = useLocale();
  if (!view.next) return null;
  const { level, step } = view.next;
  return (
    <div className={`jr-go jr-go-${place}`}>
      <Link href={stepHref(level.id, step.id)} className="pg-btn pg-btn-primary" data-testid={place === 'foot' ? 'path-next-step' : 'path-next-step-bar'}>
        <span>
          <span>{view.started ? t.page.continue : t.page.start}</span>
          <small>{level.badge}.{level.steps.indexOf(step) + 1} · {step.title[locale]}</small>
        </span>
        <MaterialIcon name="arrow_forward" size={24} />
      </Link>
    </div>
  );
}

interface PlaceSectionProps {
  level: PathLevel;
  view: PathView;
  /** The step to do now, when it is here; -1 otherwise. */
  currentIndex: number;
}

function PlaceSection({ level, view, currentIndex }: PlaceSectionProps) {
  const t = useStrings().path;
  const { locale } = useLocale();
  const place = PLACES[level.id];
  const narrow = narrowRoad(level.steps.length, currentIndex);
  const wide = wideRoad(level.steps.map(step => step.title[locale]), currentIndex);
  const done = view.doneIn(level);
  const complete = done === level.steps.length;
  // The lit part of the road goes up to the step to do now.
  const reached = complete ? level.steps.length + 1 : currentIndex >= 0 ? currentIndex + 1 : 0;

  return (
    <section aria-labelledby={`path-level-${level.id}`} data-testid={`path-level-${level.id}`} className="jr-place" data-place={place.art} style={{ '--h-narrow': `${narrow.height}px`, '--h-wide': `${wide.height}px` } as CSSProperties}>
      <Art name={`place-${place.art}`} className="jr-view" />
      <div className="jr-ground art" style={artOf(`ground-${place.art}`)}>
        <div className="jr-sign">
          <span aria-hidden="true" className="jr-badge pn">{level.badge}</span>
          <div>
            <h2 id={`path-level-${level.id}`} className="pn"><span className="sr-only">{t.page.levelLabel(level.badge)}: </span>{level.title[locale]}</h2>
            <p>{level.summary[locale]}</p>
          </div>
          <p className="jr-count">{t.page.levelProgress(done, level.steps.length)}</p>
        </div>
        <div className="jr-rail">
          <RoadDrawing road={narrow} reached={reached} className="jr-road-narrow" />
          <RoadDrawing road={wide} reached={reached} className="jr-road-wide" />
          {wide.sides.map((spot, i) => i % 3 !== 2 && <Side key={i} place={place} index={i} at={spot} className="jr-side-wide" />)}
          {narrow.sides.map((spot, i) => <Side key={i} place={place} index={i} at={spot} className="jr-side-narrow" />)}
          <ol>
            {level.steps.map((step, i) => (
              <Step key={step.id} level={level} step={step} index={i} view={view} narrow={narrow} wide={wide} />
            ))}
          </ol>
          <div className="jr-gate" data-done={complete || undefined} style={spotOf(narrow.gate, wide.gate)}>
            <Art name={complete ? 'arrival-on' : 'arrival-off'} />
            {complete && <img src="/pingo-celebrate-360.webp" alt="" width={360} height={343} loading="lazy" />}
            <p>{complete ? t.page.placeDone(level.title[locale]) : t.page.placeLeft(level.steps.length - done)}</p>
          </div>
        </div>
        {level.tools.length > 0 && <div className="jr-tools"><LevelTools level={level} /></div>}
      </div>
    </section>
  );
}

function RoadDrawing({ road, reached, className }: { road: Road; reached: number; className: string }) {
  const whole = road.stretches.join('');
  return (
    <svg className={`jr-road ${className}`} viewBox={`0 0 100 ${road.height}`} preserveAspectRatio="none" aria-hidden="true">
      <path className="jr-road-edge" d={whole} />
      <path className="jr-road-top" d={whole} />
      <path className="jr-road-line" d={whole} />
      {reached > 0 && <path className="jr-road-lit" d={road.stretches.slice(0, reached).join('')} />}
    </svg>
  );
}

const spotOf = (narrow: { x: number; y: number }, wide: { x: number; y: number }) =>
  ({ '--xn': `${narrow.x}%`, '--yn': `${narrow.y}px`, '--xw': `${wide.x}%`, '--yw': `${wide.y}px` }) as CSSProperties;

function Side({ place, index, at, className }: { place: (typeof PLACES)[keyof typeof PLACES]; index: number; at: { x: number; y: number }; className: string }) {
  const side = place.sides[index % place.sides.length];
  return <Art name={`side-${side.name}`} className={`jr-side ${className}`} style={{ left: `${at.x}%`, top: `${at.y}px`, '--w': side.width, '--h': side.height } as CSSProperties} />;
}

interface StepProps {
  level: PathLevel;
  step: PathStep;
  index: number;
  view: PathView;
  narrow: Road;
  wide: Road;
}

function Step({ level, step, index, view, narrow, wide }: StepProps) {
  const t = useStrings().path;
  const { locale } = useLocale();
  const done = view.isDone(step);
  const current = view.next?.step.id === step.id;
  const status = view.statuses[step.id];
  const { art } = PLACES[level.id];
  // Under the name, only what the drawing does not say: how far a step went, not that it is a lesson.
  const detail = status?.testedOut || status?.bestScore !== undefined || (step.kind === 'kana' && !done && (current || view.isStarted(step))) ? view.detailOf(step) : '';
  return (
    <li className="jr-step" data-state={current ? 'current' : done ? 'done' : 'ahead'} data-side={index % 2 ? 'right' : 'left'} style={spotOf(narrow.steps[index], wide.steps[index])}>
      <Link href={stepHref(level.id, step.id)} aria-current={current ? 'step' : undefined} data-testid={`path-step-${step.id}`}>
        <span className="jr-lamp">
          {current && <img src="/pingo-happy-360.webp" alt="" width={322} height={360} />}
          <span className="jr-object art" style={artOf(`step-${art}-${done || current ? 'on' : 'off'}`)}><span className="jr-glyph"><StepGlyph step={step} /></span></span>
          {done && <span className="jr-tick"><MaterialIcon name="check" size={18} /></span>}
        </span>
        <span className="jr-name">
          {current && <b className="jr-here">{t.page.youAreHere}</b>}
          <strong><span className="jr-number">{level.badge}.{index + 1}</span> {step.title[locale]}</strong>
          {detail && <small>{detail}</small>}
          <span className="sr-only">. {done ? t.status.done : current ? t.status.next : t.status.todo}</span>
        </span>
      </Link>
    </li>
  );
}
