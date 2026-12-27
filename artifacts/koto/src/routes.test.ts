import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { BROWSER_ROUTES } from '../scripts/browser-routes.mjs';

const read = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8');

const routes = [...read('./App.tsx').matchAll(/<Route path="([^"]+)"/g)].map(match => match[1]);
const prerendered = [...read('../public/sitemap.xml').matchAll(/<loc>https:\/\/[^/<]+([^<]*)<\/loc>/g)].map(match => match[1] || '/');
const redirected = [...read('../public/_redirects').matchAll(/^(\/\S*) \/\S* 301$/gm)].map(match => match[1]);
const addresses = [...prerendered, ...BROWSER_ROUTES, ...redirected];

/** Whether an address fits a route with parameters, as "/guias/a" fits "/guias/:slug". */
const fits = (route: string, address: string) => new RegExp(`^${route.replace(/:\w+/g, '[^/]+')}$`).test(address);

// An address with no file answers 404, and a reload of that page would too.
it('gives every route of the app an address the server answers', () => {
  expect(routes.length).toBeGreaterThan(30);
  // The samples are only on a preview, never in production.
  expect(routes.filter(route => route !== '/amostra' && !addresses.some(address => fits(route, address)))).toEqual([]);
});

it('answers for no address twice, nor for one the app does not have', () => {
  expect(addresses.filter((address, i) => addresses.indexOf(address) !== i)).toEqual([]);
  expect(addresses.filter(address => !routes.some(route => fits(route, address)))).toEqual([]);
});
