import { Link } from 'wouter';
import { KanaTable } from '@/components/notebook/KanaTable';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { useLocale, useStrings } from '@/contexts/LocaleContext';
import { allKana } from '@/data/kana';
import { PATH_OUTLINE, outlineHref, outlineSteps } from '@/data/path/outline';
import { useKanaMarks } from '@/hooks/useKanaMarks';

const [LEVEL_0] = PATH_OUTLINE;
/** The first kana step, open on the page, and how many of the ones after it are listed. */
const OPEN = LEVEL_0.steps.findIndex(step => step.kind === 'kana');
const LISTED = 5;

const kanaById = new Map(allKana.map(kana => [kana.id, kana]));
const FIRST_KANA = LEVEL_0.steps[OPEN].kanaIds!.map(id => kanaById.get(id)!);

/** Where the path begins, right under the invitation: the first page of the notebook open, and the next ones by name. */
export function PathStart() {
  const strings = useStrings();
  const t = strings.landing.pathStart;
  const { locale } = useLocale();
  const marks = useKanaMarks(FIRST_KANA);
  const open = LEVEL_0.steps[OPEN];
  const openHref = outlineHref(LEVEL_0.id, open.id);
  const rows = LEVEL_0.steps.map((step, i) => ({ step, number: `${LEVEL_0.badge}.${i + 1}` }));
  const listed = [rows[0], ...rows.slice(OPEN + 1, OPEN + 1 + LISTED)];

  return (
    <section aria-labelledby="path-start" className="grid gap-6">
      <div className="grid gap-1.5">
        <h2 id="path-start" className="pg-h2">{t.title}</h2>
        <p className="max-w-[60ch] text-(--color-text-secondary)">{t.text(LEVEL_0.steps.length)}</p>
      </div>

      <div className="grid gap-9 lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] lg:gap-16 items-start">
        <div className="grid gap-4">
          <p className="flex items-baseline gap-2.5">
            <span className="font-hand text-2xl text-pg-red-ink">{LEVEL_0.badge}.{OPEN + 1}</span>
            <Link href={openHref} className="text-xl font-black tracking-tight hover:underline underline-offset-4">{open.title[locale]}</Link>
          </p>
          <KanaTable items={FIRST_KANA} marks={marks} currentId="h-a" label={open.title[locale]} testIdPrefix="path-start" />
          <Link href={openHref} className="pg-btn pg-btn-primary pg-btn-xl" data-testid="path-start-first">
            {t.start}
            <MaterialIcon name="arrow_forward" size={22} />
          </Link>
        </div>

        <div className="grid gap-3">
          <ol className="pg-ruled">
            {listed.map(({ step, number }) => (
              <li key={step.id}>
                <Link href={outlineHref(LEVEL_0.id, step.id)} className="grid grid-cols-[46px_minmax(0,1fr)_auto] items-center gap-x-2 min-h-[72px] py-2.5 hover:bg-pg-ice">
                  <span className="font-hand text-[21px] text-pg-red-ink">{number}</span>
                  <span className="min-w-0">
                    <strong className="block leading-snug">{step.title[locale]}</strong>
                    <span className="block text-[15.5px] text-(--color-text-secondary) leading-snug">{step.summary[locale]}</span>
                  </span>
                  <MaterialIcon name="arrow_forward" size={20} className="text-pg-red-ink" />
                </Link>
              </li>
            ))}
          </ol>
          <Link href="/trilha" className="pg-link justify-self-start">{t.all(outlineSteps().length)}</Link>
        </div>
      </div>
    </section>
  );
}
