import { useEffect, useState, type ComponentType } from 'react';
import { useStrings } from '../contexts/LocaleContext';
import { loadKana } from '../data/strokeData';

/**
 * The /trilha pages load on demand: with their lessons they are over half of the app's JavaScript, and
 * no other page needs them. main.tsx loads them before the first render when the URL is a /trilha one,
 * and the prerender loads them before rendering (entry-server.tsx, `prepare`), so both render them in
 * one pass. A visitor who arrives elsewhere and opens the path sees a short loading line.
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
    return <p className="py-16 text-center text-sm text-(--color-text-secondary)" role="status">{t.text}</p>;
  }
  return (
    <div className="py-16 text-center space-y-3">
      <p className="text-sm text-(--color-text-secondary)">{t.error}</p>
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
export const PathStepPage = lazyPathPage((pages) => pages.PathStepPage);
export const PlacementPage = lazyPathPage((pages) => pages.PlacementPage);
