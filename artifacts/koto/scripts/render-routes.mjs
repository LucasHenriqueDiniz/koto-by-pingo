// Renders every route of the app with the server entry, into one HTML file per route, so two
// builds can be compared byte for byte. Not part of `build`: it is the check behind "the pt-BR
// pages are identical to before" when strings move into the catalogues (plan play-app, slice 7).
//
//   node scripts/render-routes.mjs <outDir> [locale]
//
// It bundles src/entry-server.tsx under node_modules/.cache (the bundle imports react and the rest
// from node_modules, so it must sit inside the app), then writes <outDir>/<locale>/<route>.html.
// Math.random is reseeded before each route, so the trainers that shuffle render the same order
// on both sides. Only the first screen of a route is covered: what a click reveals needs a browser.

import { execFileSync } from 'node:child_process';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const NOT_FOUND_ROUTE = '/rota-que-nao-existe';
const APP_ROUTES = [
  '/entrar', '/home',
  '/kana/treinar', '/kana/revisar', '/kana/estatisticas', '/kana/configurar',
  '/kanji/treinar', '/kanji/revisar', '/kanji/estatisticas', '/kanji/configurar',
  '/vocabulario/treinar', '/progresso', '/configuracoes', NOT_FOUND_ROUTE,
];

const [outDirArg, locale = 'pt-BR'] = process.argv.slice(2);
if (!outDirArg) throw new Error('usage: node scripts/render-routes.mjs <outDir> [locale]');

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// The public pages, guide and exam slugs included, come from the sitemap the prerender uses, so a
// renamed slug cannot leave this check rendering a "not found" page on both sides.
const sitemap = await readFile(path.join(appRoot, 'public/sitemap.xml'), 'utf8');
const sitemapRoutes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
if (sitemapRoutes.length === 0) throw new Error('render-routes: public/sitemap.xml lists no <loc>');
const ROUTES = [...new Set([...sitemapRoutes, ...APP_ROUTES])];
const outDir = path.resolve(outDirArg);
const serverDir = path.join(appRoot, 'node_modules/.cache/render-routes', `${process.pid}-${Date.now()}`);

execFileSync(
  'npx',
  ['vite', 'build', '--config', 'vite.config.ts', '--ssr', 'src/entry-server.tsx', '--outDir', serverDir, '--emptyOutDir', '--logLevel', 'error'],
  { cwd: appRoot, stdio: 'inherit' },
);

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const { render, prepare } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href);
await prepare();

for (const route of ROUTES) {
  Math.random = seededRandom(42);
  const page = render(route, locale);
  if (page.notFound && route !== NOT_FOUND_ROUTE) {
    throw new Error(`render-routes: ${route} rendered its "not found" state`);
  }
  const file = path.join(outDir, locale, route === '/' ? 'index.html' : `${route.slice(1)}.html`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, `<title>${page.title}</title>\n<meta name="description" content="${page.description}">\n${page.html}\n`);
}
await rm(serverDir, { recursive: true, force: true });
console.log(`rendered ${ROUTES.length} routes (${locale}) into ${path.join(outDir, locale)}`);
