import { APP_NAME } from '../constants/brand';

const DEFAULT_TITLE = `Treine japonês com kana, vocabulário e simulados · ${APP_NAME}`;
const DEFAULT_DESC = 'Treine japonês em sessões rápidas com kana, vocabulário, escuta, progresso e simulados estilo JLPT.';

/** The document title a page gets: its own name plus the brand, or the default. */
export function pageTitle(title?: string): string {
  return title ? `${title} · ${APP_NAME}` : DEFAULT_TITLE;
}

export function pageDescription(description?: string): string {
  return description || DEFAULT_DESC;
}

/**
 * Points the canonical link and og:url at the current path. The origin is kept from the link
 * already in the page (index.html, or the sitemap URL the prerender wrote), so it stays the
 * canonical host on any address the site is served from, pages.dev included.
 */
function updateCanonicalUrl(): void {
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) return;
  const url = new URL(window.location.pathname, canonical.href).href;
  canonical.setAttribute('href', url);
  document.querySelector('meta[property="og:url"]')?.setAttribute('content', url);
}

/**
 * `noindex` is for a page that answers a URL the app does not have. Such a URL already comes with a 404
 * (scripts/prerender.mjs), but one that passes a rule with a parameter in public/_redirects, or one reached
 * inside the app, does not. Every other page resets it, so it never outlives the 404.
 */
export function updatePageSEO(title?: string, description?: string, options: { noindex?: boolean } = {}): void {
  document.title = pageTitle(title);
  const robots = document.querySelector('meta[name="robots"]');
  if (robots) robots.setAttribute('content', options.noindex ? 'noindex' : 'index, follow');
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', pageDescription(description));
  }
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', document.title);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', pageDescription(description));
  updateCanonicalUrl();
}
