import { Link } from 'wouter';
import { Sheet } from '@/components/kit';
import { Lantern } from '@/components/path/Lantern';
import { StepGlyph } from '@/components/path/StepGlyph';
import { StepTitle } from '@/components/path/StepTitle';
import { Art, artOf } from '@/components/scene/Art';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useLocale, useStrings } from '@/contexts/LocaleContext';
import { PATH_OUTLINE, outlineHref, outlineSteps } from '@/data/path/outline';
import { getPathStepStatuses } from '@/services/progress/progress.local';

const [LEVEL_0] = PATH_OUTLINE;
/** How many of the first steps stand by the road. */
const SHOWN = LEVEL_0.steps.slice(0, 6);
const FIRST_KANA_STEP = LEVEL_0.steps.find(step => step.kind === 'kana')!;
const ALL_STEPS = outlineSteps().map(({ step }) => step);

/** Where the journey begins, right under the first screen: the village, and its first lanterns by name. */
export function PathStart() {
  const t = useStrings().landing.pathStart;
  const { locale } = useLocale();
  const statuses = getPathStepStatuses(ALL_STEPS);

  return (
    <section aria-labelledby="path-start" className="bk-road" data-place="village">
      <Art name="place-village" className="bk-road-view" />
      <div className="bk-road-ground art" style={artOf('ground-village')}>
        <div className="bk-in">
          <Sheet className="bk-road-sign" tape="gold">
            <h2 id="path-start" className="pn">{t.title}</h2>
            <p>{t.text(LEVEL_0.steps.length)}</p>
          </Sheet>
          <ol>
            {SHOWN.map((step, i) => (
              <li key={step.id}>
                <Link href={outlineHref(LEVEL_0.id, step.id)}>
                  <Lantern place="village" on={i === 0 || Boolean(statuses[step.id]?.done)}><StepGlyph step={step} /></Lantern>
                  <strong>{LEVEL_0.badge}.{i + 1} <StepTitle text={step.title[locale]} /></strong>
                </Link>
              </li>
            ))}
          </ol>
          <div className="bk-road-go">
            <Link href={outlineHref(LEVEL_0.id, FIRST_KANA_STEP.id)} className="pg-btn pg-btn-primary pg-btn-xl">
              {t.start}
              <MaterialIcon name="arrow_forward" size={22} />
            </Link>
            <Link href="/trilha" className="pg-btn pg-btn-xl">{t.all(ALL_STEPS.length)}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
