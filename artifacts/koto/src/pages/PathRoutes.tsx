import { useEffect, useState, type ComponentType } from 'react';
import { useStrings } from '../contexts/LocaleContext';
import { loadKana } from '../data/strokeData';

/**
 * The /trilha pages load on demand: with their lessons they are over half of the app's JavaScript, and
 * no other page needs them. main.tsx loads them before the first render when the URL is a /trilha one,
 * and the prerender loads them before rendering (entry-server.tsx, `prepare`), so both render them in
 * one pass. A visitor who arrives elsewhere and opens the path sees its outline for a moment.
 */
type PathPages = typeof import('./pathPages');

let loaded: PathPages | undefined;
let loading: Promise<PathPages> | undefined;

export function loadPathPages(): Promise<PathPages> {
  // The strokes too: a kana step opens with one drawn on its board.
  loading ??= Promise.all([import('./pathPages'), loadKana()]).then(
    ([pages]) => (loaded = pages),
    (error: unknown) => {
      loading = undefined;
      throw error;
    },
  );
  return loading;
}

export function isPathRoute(pathname: string): boolean {
  return pathname === '/trilha' || pathname.startsWith('/trilha/');
}

function PathLoading({ failed, onRetry }: { failed: boolean; onRetry: () => void }) {
  const t = useStrings().path.loading;
  if (!failed) {
    return (
      <div className="max-w-6xl mx-auto px-[var(--pg-gutter)] lg:px-10 py-8 lg:py-12 grid gap-8" role="status">
        <span className="sr-only">{t.text}</span>
        <span className="pg-skeleton h-10 w-3/4 max-w-md" />
        <span className="grid grid-cols-5 lg:grid-cols-10 gap-px">
          {Array.from({ length: 10 }, (_, i) => <span key={i} className="pg-skeleton rounded-none! aspect-[5/6]" />)}
        </span>
        <span className="grid gap-3">
          {Array.from({ length: 3 }, (_, i) => <span key={i} className="pg-skeleton h-14" />)}
        </span>
      </div>
    );
  }
  return (
    <div className="py-16 px-[var(--pg-gutter)] grid justify-items-center gap-4 text-center">
      <p>{t.error}</p>
      <button type="button" onClick={onRetry} className="pg-btn pg-btn-primary">
        {t.retry}
      </button>
    </div>
  );
}

function lazyPathPage(pick: (pages: PathPages) => ComponentType): ComponentType {
  return function LazyPathPage() {
    const [pages, setPages] = useState(loaded);
    const [failed, setFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
      if (pages) return;
      let cancelled = false;
      setFailed(false);
      loadPathPages().then(
        (result) => {
          if (!cancelled) setPages(result);
        },
        () => {
          if (!cancelled) setFailed(true);
        },
      );
      return () => {
        cancelled = true;
      };
    }, [pages, attempt]);

    if (!pages) return <PathLoading failed={failed} onRetry={() => setAttempt((n) => n + 1)} />;
    const Page = pick(pages);
    return <Page />;
  };
}

export const PathPage = lazyPathPage((pages) => pages.PathPage);
export const PathLevelPage = lazyPathPage((pages) => pages.PathLevelPage);
export const PathStepPage = lazyPathPage((pages) => pages.PathStepPage);
export const LetterPage = lazyPathPage((pages) => pages.LetterPage);
export const PlacementPage = lazyPathPage((pages) => pages.PlacementPage);
