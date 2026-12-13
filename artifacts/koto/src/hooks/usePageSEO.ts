import { createContext, useContext, useEffect } from 'react';
import { updatePageSEO } from '../utils/seo';

/** What a page declared about itself while it rendered: the input to its <title> and meta tags. */
export interface PageMeta {
  title?: string;
  description?: string;
  /** The page is the "not found" state of a route with a parameter, such as an unknown slug. */
  notFound?: boolean;
}

/**
 * Filled only by the build-time prerender (src/entry-server.tsx), which has no `document` and
 * runs no effects. In the browser there is no provider, and the effect below updates the DOM.
 */
export const PageMetaCollector = createContext<PageMeta | null>(null);

/**
 * Sets the page's title and description.
 *
 * Every page listed in public/sitemap.xml must use this rather than calling updatePageSEO in an
 * effect: the prerendered HTML takes its <title> and description from what this records, and an
 * effect never runs during the prerender.
 */
export function usePageSEO(title?: string, description?: string, options: { notFound?: boolean } = {}): void {
  const notFound = options.notFound ?? false;
  const collector = useContext(PageMetaCollector);
  if (collector) {
    collector.title = title;
    collector.description = description;
    collector.notFound = notFound;
  }

  // A "not found" state asks search engines not to index it (updatePageSEO).
  useEffect(() => {
    updatePageSEO(title, description, { noindex: notFound });
  }, [title, description, notFound]);
}
