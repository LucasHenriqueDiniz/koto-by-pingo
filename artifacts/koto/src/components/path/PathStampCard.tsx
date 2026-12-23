import { Fragment, useState, type CSSProperties } from 'react';
import { Link } from 'wouter';
import { MaterialIcon } from '../ui/MaterialIcon';
import { Stamp } from '../notebook/Stamp';
import { tiltOf } from '../notebook/KanaTable';
import { useLocale, useStrings } from '../../contexts/LocaleContext';
import { PATH_LEVELS, stepHref } from '../../data/path';
import { stepGlyph } from '../../data/path/glyph';
import type { PathLevel, PathStep } from '../../types/path';
import { LevelTools } from './LevelTools';
import { StepGlyph } from './StepGlyph';
import type { PathView } from './usePathView';

/** Squares to a row, on a phone and from 1024px, as in `.nb-card` (index.css). */
const COLUMNS = { narrow: 5, wide: 10 };

/**
 * The path as the stamp cards of Japan: a card per level and a square per step, with the Japanese it teaches.
 * A step done gets Pingo's stamp. A tap on a square opens what it is, right under its row.
 */
export function PathStampCard({ view }: { view: PathView }) {
  const [openId, setOpenId] = useState<string>();
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:gap-16">
      <NextSquare view={view} />
      {PATH_LEVELS.map(level => (
        <LevelCard key={level.id} level={level} view={view} openId={openId} onOpen={id => setOpenId(current => (current === id ? undefined : id))} />
      ))}
    </div>
  );
}

/** The square of the day, big: the step to do now. */
function NextSquare({ view }: { view: PathView }) {
  const t = useStrings().path;
  const { locale } = useLocale();
  if (!view.next) return null;
  const { level, step } = view.next;
  return (
    <section aria-labelledby="path-next" className="grid grid-cols-[112px_minmax(0,1fr)] sm:grid-cols-[168px_minmax(0,1fr)] lg:grid-cols-[210px_minmax(0,1fr)] items-center gap-x-4 gap-y-5 lg:gap-x-9">
      <span className="nb-cell nb-cell-framed sm:row-span-2" data-state="learning" aria-hidden="true">
        <span className="nb-square">
          <StepGlyph step={step} />
        </span>
      </span>
      <div className="min-w-0 grid gap-1">
        <p className="text-(--color-text-secondary)">
          {t.page.nextUp} <span className="font-hand text-[19px] text-pg-red-ink">{level.badge}.{level.steps.indexOf(step) + 1}</span>
        </p>
        <h2 id="path-next" className="text-[22px] lg:text-[32px] leading-[1.15]">{step.title[locale]}</h2>
        <p className="text-(--color-text-secondary) leading-snug lg:text-lg">{step.summary[locale]}</p>
      </div>
      <Link href={stepHref(level.id, step.id)} className="pg-btn pg-btn-primary pg-btn-xl col-span-2 sm:col-span-1 sm:col-start-2 sm:justify-self-start sm:min-w-[230px]" data-testid="path-next-step">
        {view.started ? t.page.continue : t.page.start}
        <MaterialIcon name="arrow_forward" size={22} />
      </Link>
    </section>
  );
}

function LevelCard({ level, view, openId, onOpen }: { level: PathLevel; view: PathView; openId?: string; onOpen: (id: string) => void }) {
  const t = useStrings().path;
  const { locale } = useLocale();
  const done = view.doneIn(level);
  /** A level of lessons has nothing to write under its squares until the first quiz. */
  const withMargin = level.steps.some(step => step.kind === 'kana' || view.isDone(step) || view.isStarted(step));

  return (
    <section aria-labelledby={`path-level-${level.id}`} data-testid={`path-level-${level.id}`} className="grid gap-4">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3.5 lg:gap-x-5">
        <span aria-hidden="true" className="font-hand text-[44px] lg:text-[58px] leading-[0.9] text-pg-red-ink">{level.badge}</span>
        <div className="min-w-0">
          <h2 id={`path-level-${level.id}`} className="pg-section-title scroll-mt-[calc(var(--app-header-h)+16px)]">
            <span className="sr-only">{t.page.levelLabel(level.badge)}: </span>{level.title[locale]}
          </h2>
          <p className="mt-1 max-w-[70ch] text-(--color-text-secondary) leading-snug">{level.summary[locale]}</p>
        </div>
        <p className="text-right whitespace-nowrap text-(--color-text-secondary)" aria-label={t.page.levelProgress(done, level.steps.length)}>
          <strong className="font-hand text-[26px] leading-none text-pg-red-ink">{done}</strong>/{level.steps.length}
        </p>
      </div>

      <ol className="nb-card">
        {level.steps.map((step, i) => (
          <Fragment key={step.id}>
            <StepSquare level={level} step={step} index={i} view={view} open={step.id === openId} onOpen={() => onOpen(step.id)} withMargin={withMargin} />
            {step.id === openId && <StepNote level={level} step={step} index={i} view={view} />}
          </Fragment>
        ))}
      </ol>

      <LevelTools level={level} />
    </section>
  );
}

interface StepProps {
  level: PathLevel;
  step: PathStep;
  index: number;
  view: PathView;
}

function StepSquare({ level, step, index, view, open, onOpen, withMargin }: StepProps & { open: boolean; onOpen: () => void; /** The row under the square, for a count or a score. */ withMargin: boolean }) {
  const t = useStrings().path;
  const { locale } = useLocale();
  const done = view.isDone(step);
  const isNext = view.next?.step.id === step.id;
  const status = view.statuses[step.id];
  // Of a step done the stamp says it all, but for the grade of a quiz.
  const margin = status?.testedOut ? ''
    : step.kind === 'kana' ? (done ? '' : `${status?.mastered ?? 0}/${status?.total ?? 0}`)
    : status?.bestScore !== undefined ? `${status.bestScore}%` : '';

  return (
    <li style={{ order: index * 2 }}>
      {/* A link, so it opens in a new tab and a search engine follows it; a plain tap opens the note first. */}
      <Link
        href={stepHref(level.id, step.id)}
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey) return;
          event.preventDefault();
          onOpen();
        }}
        className="nb-cell"
        data-state={done ? 'mastered' : isNext || view.isStarted(step) ? 'learning' : 'new'}
        aria-current={isNext ? 'step' : undefined}
        aria-expanded={open}
        title={step.title[locale]}
        data-testid={`path-step-${step.id}`}
      >
        <span className="nb-square">
          <span className="nb-number" aria-hidden="true">{index + 1}</span>
          <StepGlyph step={step} />
        </span>
        {withMargin && (
          <span className="nb-reading" aria-hidden="true">
            {margin}
            {done && <Stamp tilt={tiltOf(stepGlyph(step))} />}
          </span>
        )}
        <span className="sr-only">
          {level.badge}.{index + 1} {step.title[locale]}. {view.detailOf(step)}. {done ? t.status.done : isNext ? t.status.next : t.status.todo}
        </span>
      </Link>
    </li>
  );
}

/** What a square is, under its row: the title, the summary, how far it went and the way in. */
function StepNote({ level, step, index, view }: StepProps) {
  const t = useStrings().path;
  const { locale } = useLocale();
  const done = view.isDone(step);
  /** After the last square of the row the step is in. */
  const after = (columns: number) => (Math.floor(index / columns) + 1) * columns * 2 - 1;
  return (
    <li
      className="nb-card-note"
      style={{ '--after-narrow': after(COLUMNS.narrow), '--after-wide': after(COLUMNS.wide), '--at-narrow': index % COLUMNS.narrow, '--at-wide': index % COLUMNS.wide } as CSSProperties}
      data-testid="path-step-note"
    >
      <div className="grid gap-0.5">
        <p className="text-[15.5px] text-(--color-text-secondary)">
          <span className="font-hand text-[19px] text-pg-red-ink">{level.badge}.{index + 1}</span> · {view.detailOf(step)}
        </p>
        <h3 className="text-xl leading-snug">{step.title[locale]}</h3>
        <p className="text-(--color-text-secondary) leading-snug">{step.summary[locale]}</p>
      </div>
      <Link href={stepHref(level.id, step.id)} className="pg-btn" data-testid="path-open-step">
        {done ? t.page.again : view.isStarted(step) ? t.page.continue : t.page.start}
        <MaterialIcon name="arrow_forward" size={20} />
      </Link>
    </li>
  );
}
