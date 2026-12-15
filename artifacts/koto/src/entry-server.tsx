import { renderToString } from 'react-dom/server';
import App from './App';
import { createWebAds } from './adapters/web/ads';
import { createWebReminders } from './adapters/web/reminders';
import { createWebSpeech } from './adapters/web/speech';
import { LocaleProvider } from './contexts/LocaleContext';
import { PlatformProvider } from './contexts/PlatformContext';
import { PageMetaCollector, type PageMeta } from './hooks/usePageSEO';
import { AuthProvider } from './services/auth/auth.components';
import { pageDescription, pageTitle } from './utils/seo';
import type { Platform } from './ports/platform';
import { DEFAULT_LOCALE, type Locale } from './strings/locale';
import { preloadJlptLists } from './data/jlptLists';
import { loadPathPages } from './pages/PathRoutes';

/**
 * Build-time prerender entry (scripts/prerender.mjs). Renders one route the way a first-time,
 * signed-out visitor sees it, so crawlers that run no JavaScript still get the page's text.
 *
 * The browser does not hydrate this markup: main.tsx mounts with createRoot, which replaces it.
 * Progress lives in localStorage and the session in Clerk, neither of which exists here, so the
 * client's first render would not match anyway.
 */
const platform: Platform = {
  ads: createWebAds({ showPlaceholders: false }),
  reminders: createWebReminders(),
  speech: createWebSpeech(undefined),
};

/**
 * Loads what pages fetch lazily in the browser, so `render` can return it in one synchronous pass.
 * Call once before rendering.
 */
export async function prepare(): Promise<void> {
  await Promise.all([preloadJlptLists(), loadPathPages()]);
}

export interface RenderedPage {
  /** The markup that goes inside #root. */
  html: string;
  /** The full <title>, or null when the route declared none through usePageSEO. */
  title: string | null;
  description: string;
  /** True when the route rendered its "not found" state, such as a guide slug that does not exist. */
  notFound: boolean;
}

const NO_DEVICE_LANGUAGES: readonly string[] = [];

/**
 * The prerender passes only the path, so every static page is pt-BR, the product's language.
 * `locale` exists for scripts/render-routes.mjs, which renders the English pages to compare them.
 */
export function render(path: string, locale: Locale = DEFAULT_LOCALE): RenderedPage {
  const meta: PageMeta = {};
  const html = renderToString(
    <AuthProvider>
      <PlatformProvider platform={platform}>
        <LocaleProvider initialLocale={locale} deviceLanguages={NO_DEVICE_LANGUAGES}>
          <PageMetaCollector.Provider value={meta}>
            <App ssrPath={path} />
          </PageMetaCollector.Provider>
        </LocaleProvider>
      </PlatformProvider>
    </AuthProvider>,
  );
  return {
    html,
    title: meta.title === undefined ? null : pageTitle(meta.title),
    description: pageDescription(meta.description),
    notFound: meta.notFound ?? false,
  };
}
