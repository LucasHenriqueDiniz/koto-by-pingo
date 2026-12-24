import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const read = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8');

const routes = [...read('./App.tsx').matchAll(/<Route path="([^"]+)"/g)].map(match => match[1]);
const prerendered = [...read('../public/sitemap.xml').matchAll(/<loc>https:\/\/[^/<]+([^<]*)<\/loc>/g)].map(match => match[1] || '/');
const rules = [...read('../public/_redirects').matchAll(/^(\/\S*) (\/\S*) (\d+)$/gm)].map(match => match[1]);

/** Whether an address fits a route with parameters, as "/guias/a" fits "/guias/:slug". */
const fits = (route: string, address: string) => new RegExp(`^${route.replace(/:\w+/g, '[^/]+')}$`).test(address);

// An address with neither a file nor a rule answers 404, and a reload of that page would too.
it('gives every route of the app a file or a rule on the server', () => {
  expect(routes.length).toBeGreaterThan(30);
  // The samples are only on a preview, never in production.
  const lost = routes.filter(route => route !== '/amostra' && !rules.includes(route) && !prerendered.some(address => fits(route, address)));
  expect(lost).toEqual([]);
});

it('has no rule for a page that has a file, nor for one that the app does not have', () => {
  expect(rules.filter(rule => prerendered.includes(rule) || !routes.includes(rule))).toEqual([]);
});
