import type { CSSProperties } from 'react';
import { Link } from 'wouter';
import { EndOfPageAd } from '@/components/ads/AdSlot';
import { Sheet } from '@/components/kit';
import { Art, artOf } from '@/components/scene/Art';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { Pose } from '@/components/ui/Pose';
import { useLocale, useStrings } from '@/contexts/LocaleContext';
import { levelHref } from '@/data/path';
import type { PathLevel } from '@/types/path';
import { LevelTools } from './LevelTools';
import { LEVELS } from './PlacesBar';
import { PLACES } from './places';
import { MAP } from './scenes';
import type { PathView } from './usePathView';

/** The island of the map from above, with its seven places. Only a picture: the way to the map is on the sign. */
const Journey = () => (
  <>
    <Art name="map-wide" />
    {LEVELS.map(({ id }, i) => {
      const [x, y] = MAP.wide.steps[i];
      return <Art key={id} name={`mark-${PLACES[id].art}`} className="pe-mark" style={{ '--x': x, '--y': y } as CSSProperties} />;
    })}
  </>
);

/**
 * The end of a level's page: over the last rise the next place comes into view, with its sign by the road and Pingo
 * showing the way. From the top of the mountain, what is seen is the whole journey.
 */
export function PlaceEnd({ level, view }: { level: PathLevel; view: PathView }) {
  const t = useStrings().path;
  const { locale } = useLocale();
  const at = LEVELS.indexOf(level);
  const ahead: PathLevel | undefined = LEVELS[at + 1];
  const previous: PathLevel | undefined = LEVELS[at - 1];
  const art = PLACES[(ahead ?? level).id].art;

  return (
    <div className="pe" data-place={art} data-top={!ahead || undefined}>
      <div aria-hidden="true" className="pe-view">
        {ahead ? <><Art name={`far-${art}`} /><Art name={`near-${art}`} /></> : <Journey />}
      </div>
      <div className="pe-land">
        <nav aria-label={t.level.others} className="pe-roads">
          <div className="pe-post">
            <span className="pe-pingo"><Pose pose="happy" lazy /></span>
            <Link href={ahead ? levelHref(ahead.id) : '/trilha'} className="pe-sign" data-ready={view.doneIn(level) === level.steps.length || undefined} data-testid="path-level-next">
              <span>
                <small>{ahead ? t.level.next : t.level.map}</small>
                <strong className="pn">{ahead ? ahead.title[locale] : t.level.fromTheTop}</strong>
                {ahead && <span>{ahead.summary[locale]}</span>}
                {ahead && <b>{t.page.levelProgress(view.doneIn(ahead), ahead.steps.length)}</b>}
              </span>
              <MaterialIcon name="arrow_forward" size={30} />
            </Link>
          </div>
          {previous && (
            <Link href={levelHref(previous.id)} className="pe-back" data-testid="path-level-previous">
              <MaterialIcon name="arrow_back" size={24} />
              <span aria-hidden="true" className="art pe-back-mark" style={artOf(`mark-${PLACES[previous.id].art}`)} />
              <span>
                <small>{t.level.previous}</small>
                <strong className="pn">{previous.title[locale]}</strong>
              </span>
            </Link>
          )}
        </nav>
        {level.tools.length > 0 && <Sheet className="pe-tools"><LevelTools level={level} /></Sheet>}
        {t.page.lessonLanguageNote && <Sheet className="pe-note"><p>{t.page.lessonLanguageNote}</p></Sheet>}
        <EndOfPageAd />
      </div>
    </div>
  );
}
