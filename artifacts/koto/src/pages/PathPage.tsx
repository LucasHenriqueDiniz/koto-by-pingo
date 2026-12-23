import { useEffect, useState } from 'react';
import { Link, useLocation, useSearch } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { PathStampCard } from '../components/path/PathStampCard';
import { PathTrainLine } from '../components/path/PathTrainLine';
import { usePathView } from '../components/path/usePathView';
import { usePageSEO } from '../hooks/usePageSEO';
import { useStrings } from '../contexts/LocaleContext';

/** The two drawings of the path under review (`?ideia=2`); the one not chosen goes away. */
const IDEAS = [1, 2] as const;

export function PathPage() {
  const t = useStrings().path;
  const nav = useStrings().common.nav;
  usePageSEO(t.page.seoTitle, t.page.seoDescription);
  const view = usePathView();
  const [, navigate] = useLocation();
  const idea = new URLSearchParams(useSearch()).get('ideia') === '2' ? 2 : 1;

  // /trilha#path-level-n5, linked from the JLPT list pages: a link inside the app does not scroll by itself.
  const [target] = useState(() => (typeof window === 'undefined' ? '' : window.location.hash.slice(1)));
  useEffect(() => {
    if (target) document.getElementById(target)?.scrollIntoView();
  }, [target]);

  return (
    <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pt-4 lg:pt-10 pb-12 grid grid-cols-[minmax(0,1fr)] gap-7 lg:gap-14">
      <header className="grid gap-3">
        <nav aria-label={nav.breadcrumbLabel}>
          <ol className="pg-crumbs">
            <li><Link href="/">{nav.home}</Link></li>
            <li aria-hidden="true">›</li>
            <li><span aria-current="page">{t.page.title}</span></li>
          </ol>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div className="grid gap-1.5">
            <h1 className="pg-h1">{t.page.title}</h1>
            <p className="pg-lead">{t.page.description}</p>
          </div>
          <dl className="flex gap-x-7 max-[379px]:gap-x-4 max-[379px]:text-[14px] whitespace-nowrap">
            <Count done={view.totalDone} total={view.steps.length} label={t.page.stepsDone} />
            <Count done={view.levelsDone} total={view.levelsTotal} label={t.page.levelsDone} />
          </dl>
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.page.ideas.label}>
          <span aria-hidden="true" className="font-hand text-pg-red-ink max-[379px]:hidden">{t.page.ideas.label}</span>
          {IDEAS.map(n => (
            <button key={n} type="button" onClick={() => navigate(n === 1 ? '/trilha' : `/trilha?ideia=${n}`, { replace: true })} className="pg-chip" aria-pressed={idea === n}>
              {t.page.ideas[n]}
            </button>
          ))}
        </div>
      </header>

      {!view.next && (
        <p className="flex items-center gap-4 text-lg" data-testid="path-all-done">
          <img src="/pingo-celebrate-360.webp" alt="" width={360} height={343} className="w-20 h-auto flex-none" />
          {t.page.allDone}
        </p>
      )}

      {idea === 1 ? <PathStampCard view={view} /> : <PathTrainLine view={view} openLevel={target.replace('path-level-', '')} />}

      <div className="grid gap-5 max-w-[68ch]">
        {/* For a visitor with no progress: someone who already knows some Japanese should not start at kana. */}
        {!view.started && (
          <Link href="/trilha/nivelamento" className="flex items-center gap-4 py-4 border-y border-pg-line-2 hover:bg-pg-ice" data-testid="path-placement-banner">
            <MaterialIcon name="quiz" size={28} className="text-pg-red-ink" />
            <span className="min-w-0">
              <strong className="block">{t.placement.banner.title}</strong>
              <span className="block text-(--color-text-secondary)">{t.placement.banner.text}</span>
              <span className="pg-link">{t.placement.banner.cta}</span>
            </span>
          </Link>
        )}
        <p className="text-(--color-text-secondary)">{t.page.intro}</p>
        {t.page.lessonLanguageNote && <p className="text-(--color-text-secondary)">{t.page.lessonLanguageNote}</p>}
      </div>

      <EndOfPageAd />
    </div>
  );
}

function Count({ done, total, label }: { done: number; total: number; label: string }) {
  return (
    <div className="flex flex-row-reverse items-baseline gap-2">
      <dt className="text-(--color-text-secondary)">{label}</dt>
      <dd><strong className="font-hand text-[30px] leading-none text-pg-red-ink">{done}</strong><span className="text-(--color-text-secondary)">/{total}</span></dd>
    </div>
  );
}
