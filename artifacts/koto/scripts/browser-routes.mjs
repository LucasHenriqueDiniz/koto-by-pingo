/**
 * The addresses of the app that are not in public/sitemap.xml: what they show depends on the browser that opens them.
 * scripts/prerender.mjs gives each a file, so that it answers 200; an address with no file answers 404.
 * src/routes.test.ts fails when a route of App.tsx is in neither list.
 */
export const BROWSER_ROUTES = [
  '/entrar',
  '/home',
  '/progresso',
  '/trilha/cartinha',
  '/configuracoes',
  ...['kana', 'kanji'].flatMap(area => ['treinar', 'revisar', 'estatisticas', 'configurar'].map(page => `/${area}/${page}`)),
  '/vocabulario/treinar',
  ...['n5', 'n4', 'n3', 'n2', 'n1'].map(level => `/vocabulario/jlpt/${level}/estudar`),
];
