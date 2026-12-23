import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { MaterialIcon } from '../components/ui/MaterialIcon';
import { EndOfPageAd } from '../components/ads/AdSlot';
import { Journey } from '../components/path/Journey';
import { usePathView } from '../components/path/usePathView';
import { usePageSEO } from '../hooks/usePageSEO';
import { useStrings } from '../contexts/LocaleContext';

export function PathPage() {
  const t = useStrings().path;
  const nav = useStrings().common.nav;
  usePageSEO(t.page.seoTitle, t.page.seoDescription);
  const view = usePathView();

  // /trilha#path-level-n5, linked from the JLPT list pages: a link inside the app does not scroll by itself.
  const [target] = useState(() => (typeof window === 'undefined' ? '' : window.location.hash.slice(1)));
  useEffect(() => {
    if (target) document.getElementById(target)?.scrollIntoView();
  }, [target]);

  return (
    <>
      <header className="jr-top">
        <nav aria-label={nav.breadcrumbLabel}>
          <ol className="pg-crumbs">
            <li><Link href="/">{nav.home}</Link></li>
            <li aria-hidden="true">›</li>
            <li><span aria-current="page">{t.page.title}</span></li>
          </ol>
        </nav>
        <div>
          <h1 className="pn">{t.page.title}</h1>
          <p>{t.page.description}</p>
        </div>
        {/* For a visitor with no progress: someone who already knows some Japanese should not start at kana. */}
        {!view.started && (
          <Link href="/trilha/nivelamento" className="jr-placement" data-testid="path-placement-banner">
            <MaterialIcon name="quiz" size={30} />
            <span>
              <strong>{t.placement.banner.title}</strong>
              <span>{t.placement.banner.text}</span>
            </span>
            <span className="jr-placement-go">{t.placement.banner.cta}</span>
          </Link>
        )}
      </header>

      {!view.next && (
        <p className="jr-all-done" data-testid="path-all-done">
          <img src="/pingo-celebrate-360.webp" alt="" width={360} height={343} />
          {t.page.allDone}
        </p>
      )}

      <Journey view={view} target={target} />

      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 pt-9 pb-12">
        <p className="max-w-[68ch] text-(--color-text-secondary)">{t.page.intro}</p>
        {t.page.lessonLanguageNote && <p className="max-w-[68ch] mt-3 text-(--color-text-secondary)">{t.page.lessonLanguageNote}</p>}
        <EndOfPageAd />
      </div>
    </>
  );
}
