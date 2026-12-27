import { describe, expect, it } from 'vitest';
import { catalogues } from './index';
import { appCatalogues } from './app';
import { LOCALES } from './locale';

/** Every string of a catalogue, by its path. A function's text is its source, which holds the words around the values. */
function textsOf(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string' || typeof value === 'function') return [[path, String(value)]];
  if (typeof value !== 'object' || value === null) return [];
  return Object.entries(value).flatMap(([key, inner]) => textsOf(inner, path ? `${path}.${key}` : key));
}

/** The app never shows these: the landing page, the sign-in, the footer and the labels only the site draws. */
const SITE_ONLY = /^(landing|app\.signIn|app\.syncBanner|common\.footer)\b/;
const SITE_WORDS = /navegador|browser|\bsite\b|\bcli(que|ck)\b/i;

describe.each(LOCALES)('the app in %s', locale => {
  it('does not call itself a site, nor ask for a click', () => {
    const found = textsOf(appCatalogues[locale]).filter(([path, text]) => !SITE_ONLY.test(path) && SITE_WORDS.test(text));
    expect(found).toEqual([]);
  });

  it('has the same strings as the site, and leaves the site its own', () => {
    expect(textsOf(appCatalogues[locale]).map(([path]) => path)).toEqual(textsOf(catalogues[locale]).map(([path]) => path));
    expect(catalogues[locale].exams.intro.howItWorks.join()).toMatch(/navegador|browser/);
  });
});
