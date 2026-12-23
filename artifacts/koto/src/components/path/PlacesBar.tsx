import type { CSSProperties } from 'react';
import { Link } from 'wouter';
import { Art } from '@/components/scene/Art';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useLocale, useStrings } from '@/contexts/LocaleContext';
import { PATH_LEVELS, levelHref, stepHref } from '@/data/path';
import type { PathLevelId } from '@/types/path';
import { PLACES } from './places';
import type { PathView } from './usePathView';

export const LEVELS = PATH_LEVELS.filter(level => level.steps.length > 0);

/** Where on the whole journey this place is: the seven of them, always on top of a level's page, each a tap away. */
export function PlacesBar({ view, here }: { view: PathView; /** The place on this page. */ here: PathLevelId }) {
  const t = useStrings().path.page;
  const { locale } = useLocale();
  return (
    <nav className="jr-bar" aria-label={t.places}>
      <ol>
        {LEVELS.map(level => {
          const done = view.doneIn(level);
          return (
            <li key={level.id} style={{ '--done': `${Math.round((done / level.steps.length) * 100)}%` } as CSSProperties}>
              <Link
                href={levelHref(level.id)}
                aria-current={here === level.id ? 'page' : undefined}
                data-done={done === level.steps.length || undefined}
                data-next={view.next?.level.id === level.id || undefined}
                aria-label={`${t.levelLabel(level.badge)}, ${level.title[locale]}: ${t.levelProgress(done, level.steps.length)}`}
              >
                <Art name={`place-${PLACES[level.id].art}`} />
                <b>{level.badge}</b>
              </Link>
            </li>
          );
        })}
      </ol>
      <p><b className="pn">{view.totalDone}</b>/{view.steps.length} <span>{t.stepsDone}</span></p>
      <GoOn view={view} place="bar" />
    </nav>
  );
}

/** The way back in, always at hand: over the tab bar on a phone, in the bar of the places or on the map on a computer. */
export function GoOn({ view, place }: { view: PathView; place: 'bar' | 'foot' | 'map' }) {
  const t = useStrings().path;
  const { locale } = useLocale();
  if (!view.next) return null;
  const { level, step } = view.next;
  return (
    <div className={`jr-go jr-go-${place}`}>
      <Link href={stepHref(level.id, step.id)} className="pg-btn pg-btn-primary" data-testid={place === 'foot' ? 'path-next-step' : `path-next-step-${place}`}>
        <span>
          <span>{view.started ? t.page.continue : t.page.start}</span>
          <small>{level.badge}.{level.steps.indexOf(step) + 1} · {step.title[locale]}</small>
        </span>
        <MaterialIcon name="arrow_forward" size={24} />
      </Link>
    </div>
  );
}
