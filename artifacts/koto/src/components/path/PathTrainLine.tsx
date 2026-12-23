import { Link } from 'wouter';
import { MaterialIcon } from '../ui/MaterialIcon';
import { Stamp } from '../notebook/Stamp';
import { Sticker } from '../practice/Sticker';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { PATH_LEVELS, stepHref } from '../../data/path';
import { stepGlyph } from '../../data/path/glyph';
import type { PathLevel, PathStep } from '../../types/path';
import { LevelTools } from './LevelTools';
import type { PathView } from './usePathView';

/**
 * The path as a train line: a level is a stretch of it, a step a station with its number and its name, and
 * the board on the platform says the next stop. The stretch the learner is on is open; the others fold.
 */
export function PathTrainLine({ view, openLevel }: { view: PathView; /** The level the address points to (#path-level-n5). */ openLevel?: string }) {
  const here = view.next?.level.id ?? PATH_LEVELS[PATH_LEVELS.length - 1].id;
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14 items-start">
      <div className="lg:col-start-2 lg:row-start-1 lg:sticky lg:top-[calc(var(--app-header-h)+24px)]">
        <PlatformBoard view={view} />
      </div>
      <div className="lg:col-start-1 lg:row-start-1 min-w-0">
        {PATH_LEVELS.map(level => (
          <Stretch key={level.id} level={level} view={view} open={level.id === here || level.id === openLevel} />
        ))}
      </div>
    </div>
  );
}

/** The sign of a Japanese platform: the station, and on the band under it the one before and the one after. */
function PlatformBoard({ view }: { view: PathView }) {
  const t = useStrings().path;
  const { locale } = useLocale();
  if (!view.next) return null;
  const { level, step } = view.next;
  const before = view.steps[view.nextIndex - 1]?.step;
  const after = view.steps[view.nextIndex + 1]?.step;
  return (
    <section aria-labelledby="path-next" className="grid gap-5">
      <div className="nb-station">
        <p className="text-(--color-text-secondary)">{t.page.nextStop}</p>
        <p lang="ja" className="nb-station-glyph" aria-hidden="true" style={{ fontSize: `${Math.min(92, 300 / Math.max([...stepGlyph(step)].length, 1))}px` }}>{stepGlyph(step)}</p>
        <h2 id="path-next" className="text-[22px] leading-tight text-balance">{step.title[locale]}</h2>
        <p className="text-(--color-text-secondary) leading-snug text-balance">{step.summary[locale]}</p>
        <div className="nb-station-band"><StationNumber level={level} step={step} /></div>
        <p className="nb-station-ends">
          <span>{before && <><span className="sr-only">{t.step.previousStep}: </span>{before.title[locale]}</>}</span>
          <span>{after && <><span className="sr-only">{t.page.after}: </span>{after.title[locale]}</>}</span>
        </p>
      </div>
      <Link href={stepHref(level.id, step.id)} className="pg-btn pg-btn-primary pg-btn-xl" data-testid="path-next-step">
        {view.started ? t.page.continue : t.page.start}
        <MaterialIcon name="arrow_forward" size={22} />
      </Link>
    </section>
  );
}

/** A station's number in its frame, as in Tokyo's metro: the line over the stop. */
function StationNumber({ level, step }: { level: PathLevel; step: PathStep }) {
  return (
    <span className="nb-station-number">
      <span>{level.badge}</span>
      <span>{String(level.steps.indexOf(step) + 1).padStart(2, '0')}</span>
    </span>
  );
}

function Stretch({ level, view, open }: { level: PathLevel; view: PathView; open: boolean }) {
  const t = useStrings().path;
  const { locale } = useLocale();
  const done = view.doneIn(level);
  const complete = done === level.steps.length;
  return (
    <section aria-labelledby={`path-level-${level.id}`} data-testid={`path-level-${level.id}`}>
      <details className="nb-stretch" open={open} data-complete={complete || undefined}>
        <summary>
          <span className="nb-terminal" aria-hidden="true">{level.badge}</span>
          <span className="min-w-0">
            <h2 id={`path-level-${level.id}`} className="text-[21px] lg:text-2xl leading-tight scroll-mt-[calc(var(--app-header-h)+16px)]">
              <span className="sr-only">{t.page.levelLabel(level.badge)}: </span>{level.title[locale]}
            </h2>
            <span className="block text-(--color-text-secondary)">{t.page.levelProgress(done, level.steps.length)}</span>
          </span>
          <MaterialIcon name="expand_more" size={26} />
        </summary>
        <p className="pl-[74px] pb-4 max-w-[62ch] text-(--color-text-secondary) leading-snug">{level.summary[locale]}</p>
        <ol>
          {level.steps.map((step, i) => <Station key={step.id} level={level} step={step} index={i} view={view} />)}
        </ol>
        {level.tools.length > 0 && <div className="pl-[74px] pt-3 pb-7"><LevelTools level={level} /></div>}
      </details>
    </section>
  );
}

function Station({ level, step, index, view }: { level: PathLevel; step: PathStep; index: number; view: PathView }) {
  const t = useStrings().path;
  const { locale } = useLocale();
  const done = view.isDone(step);
  const isNext = view.next?.step.id === step.id;
  return (
    <li>
      <Link
        href={stepHref(level.id, step.id)}
        className="nb-stop"
        data-done={done || undefined}
        aria-current={isNext ? 'step' : undefined}
        data-testid={`path-step-${step.id}`}
      >
        <span className="nb-stop-mark" aria-hidden="true">
          {isNext ? <Sticker pose="happy" className="w-[58px] max-w-none h-auto" /> : done ? <Stamp /> : <span />}
        </span>
        <span className="min-w-0">
          <span className="block font-bold leading-snug text-[17px]">{step.title[locale]}</span>
          <span className="block text-[15px] text-(--color-text-secondary)">
            <span className="font-hand text-[17px]">{level.badge}.{index + 1}</span> · {view.detailOf(step)}
          </span>
        </span>
        <span lang="ja" className="nb-stop-glyph" aria-hidden="true">{stepGlyph(step)}</span>
        <span className="sr-only">{done ? t.status.done : isNext ? t.status.next : t.status.todo}</span>
      </Link>
    </li>
  );
}
