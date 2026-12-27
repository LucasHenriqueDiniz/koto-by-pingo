// Third step of `build`: writes one static HTML file per route in public/sitemap.xml, so a
// crawler that runs no JavaScript gets the page's text instead of an empty <div id="root">.
//
// Output layout, and why it is not <route>/index.html:
//   /              -> dist/public/index.html
//   /kana          -> dist/public/kana.html
//   /kana/aprender -> dist/public/kana/aprender.html
// Cloudflare Pages serves /kana from kana.html with a 200. From kana/index.html it would answer
// /kana with a redirect to /kana/ (html_handling "auto-trailing-slash", the default), so every
// URL in the sitemap would be a redirect. `vite preview` resolves /kana to kana.html the same way.
//
// The routes of the app that are not in the sitemap (scripts/browser-routes.mjs), like /kana/treinar,
// get a copy of the landing page's file. A one-line inline script clears #root when the URL is not the
// one the file was rendered for, so that route shows nothing until React mounts, instead of flashing the
// landing page. They are files and not rules of public/_redirects because Cloudflare Pages answers
// `/kana/treinar /index.html 200` with a redirect to the front page.
//
// Any other address gets 404.html, with that status. It is the app too, so it draws itself in the browser.
//
// The browser does not hydrate any of this; main.tsx mounts with createRoot, which replaces it.

import { readFile, mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { BROWSER_ROUTES } from './browser-routes.mjs';

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(appRoot, 'dist/public');
const serverDir = path.join(appRoot, 'dist/server');
const ROOT_DIV = '<div id="root"></div>';
const CANONICAL_LINK = /(<link rel="canonical" href=")([^"]*)(" \/>)/;

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/**
 * Replaces exactly one match, or throws: a template that changed shape must fail the build.
 * The replacement is always a function, so a "$" in a title or in the markup is never read as a
 * replacement pattern.
 */
function replaceOnce(html, pattern, replace, what) {
  const count = html.match(new RegExp(pattern.source, 'g'))?.length ?? 0;
  if (count !== 1) throw new Error(`prerender: expected exactly one ${what} in index.html, found ${count}`);
  return html.replace(pattern, replace);
}

function setMeta(html, attribute, name, value) {
  const pattern = new RegExp(`(<meta ${attribute}="${name}" content=")[^"]*(")`);
  return replaceOnce(html, pattern, (_, open, close) => `${open}${value}${close}`, `meta ${name}`);
}

/** The 404 page is served for every address it was not rendered for, so it has no pathname and keeps its markup. */
function clearIfServedForAnotherRoute(pathname) {
  if (pathname === undefined) return '';
  // JSON.stringify keeps the path a valid JS string literal; "<" cannot occur in a sitemap path.
  return (
    '<script>(function(){var r=document.getElementById("root");' +
    `if(r&&location.pathname!==${JSON.stringify(pathname)})r.replaceChildren();})();</script>`
  );
}

function fillTemplate(template, { url, pathname, html, title, description }) {
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);
  const safeUrl = escapeHtml(url);
  let page = template;
  page = replaceOnce(page, /<title>[^<]*<\/title>/, () => `<title>${safeTitle}</title>`, '<title>');
  page = replaceOnce(page, CANONICAL_LINK, (_, open, _href, close) => `${open}${safeUrl}${close}`, '<link rel="canonical">');
  page = setMeta(page, 'property', 'og:url', safeUrl);
  page = setMeta(page, 'name', 'description', safeDescription);
  page = setMeta(page, 'property', 'og:title', safeTitle);
  page = setMeta(page, 'property', 'og:description', safeDescription);
  page = setMeta(page, 'name', 'twitter:title', safeTitle);
  page = setMeta(page, 'name', 'twitter:description', safeDescription);
  // A page whose h1 is in the round face (styles/kit.css), as the header is, does not ask for the interface's black first.
  if (/<h1 class="[^"]*\bpn\b/.test(html)) page = replaceOnce(page, /\s*<link rel="preload" href="\/fonts\/zen-kaku-latin-900\.woff2"[^>]*>/, () => '', 'the preload of zen-kaku-latin-900.woff2');
  page = replaceOnce(
    page,
    new RegExp(ROOT_DIV),
    () => `<div id="root">${html}</div>\n    ${clearIfServedForAnotherRoute(pathname)}`,
    ROOT_DIV,
  );
  return page;
}

function outputFile(pathname) {
  if (pathname === '/') return 'index.html';
  return `${pathname.replace(/^\/|\/$/g, '')}.html`;
}

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
const sitemap = await readFile(path.join(distDir, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
if (urls.length === 0) throw new Error('prerender: sitemap.xml lists no <loc>');

// Each page's canonical URL is its sitemap <loc>. index.html carries the same origin for the routes
// that are not prerendered (utils/seo.ts swaps in the path), so the two must name the same host.
const templateCanonical = template.match(CANONICAL_LINK)?.[2];
if (!templateCanonical) throw new Error('prerender: index.html has no <link rel="canonical" href="..." />');
const templateOrigin = new URL(templateCanonical).origin;
const strayUrl = urls.find(url => url.origin !== templateOrigin);
if (strayUrl) {
  throw new Error(`prerender: ${strayUrl.href} in sitemap.xml is not on ${templateOrigin}, the canonical origin in index.html`);
}

const { render, prepare } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);
await prepare();

const rows = [];
for (const { href, pathname } of urls) {
  const page = render(pathname);
  if (page.title === null) {
    throw new Error(
      `prerender: ${pathname} declared no title. Either the sitemap lists a route the app does ` +
        'not have (it rendered the 404 page), or the page sets its title in an effect instead of usePageSEO.',
    );
  }
  if (page.notFound) {
    throw new Error(`prerender: ${pathname} rendered its "not found" state; the sitemap lists a slug the app does not have.`);
  }
  const file = outputFile(pathname);
  const target = path.join(distDir, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, fillTemplate(template, { url: href, pathname, ...page }));
  rows.push(`${pathname.padEnd(48)} -> ${file}`);
}

const frontPage = await readFile(path.join(distDir, 'index.html'));
// The page of samples is only in the build of a preview (__SAMPLES__ in vite.config.ts).
const samples = render('/amostra').notFound ? [] : ['/amostra'];
for (const route of [...BROWSER_ROUTES, ...samples]) {
  const target = path.join(distDir, outputFile(route));
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, frontPage);
}

const lost = render('/404');
if (!lost.notFound || lost.title === null) throw new Error('prerender: /404 did not render the "not found" page');
const lostPage = fillTemplate(template, { url: `${templateOrigin}/`, ...lost });
await writeFile(path.join(distDir, '404.html'), setMeta(lostPage, 'name', 'robots', 'noindex'));

await rm(serverDir, { recursive: true, force: true });
console.log(`prerendered ${rows.length} routes from sitemap.xml:\n  ${rows.join('\n  ')}`);
