## How to add a new page

1. Create `src/pages/SomePage.tsx`
2. Export the component function with `PageHeader` + `usePageSEO`
3. Add the route in `App.tsx`
4. Add the link in `DesktopSidebar.tsx` and `MobileBottomNav.tsx`
5. If search engines should index it, add it to `public/sitemap.xml`. The build then prerenders it
   to `dist/public/<path>.html` (see `scripts/prerender.mjs`), so its text is in the HTML without JS.

## How to add a guide (`/guias/:slug`)

1. Create `src/data/guides/<slug>.ts` exporting a `Guide` (`src/types/guides.ts`): intro, sections
   of paragraph/list/table/callout blocks, practice links and sources. Copy is pt-BR.
2. Add it to the `guides` array in `src/data/guides/index.ts`.
3. Add `/guias/<slug>` to `public/sitemap.xml`.

The author byline is still a TODO in `GuidePage.tsx` until the site owner's identity is decided.

## How to add vocabulary words

Edit `src/data/vocabulary.ts`. The meaning and the category are product data, in pt-BR:
```ts
{ id: 'v-046', japanese: '猫', kana: 'ねこ', romaji: 'neko',
  meaningPt: 'gato', category: 'animais', level: 'N5' }
```
`categories` is computed automatically through a `Set`.

## How to add mock-exam questions

Edit `src/data/mockExams.ts`. The prompt, options and explanation are product content, in pt-BR:
```ts
{
  id: 'n5-q-XX', type: 'vocabulary', prompt: '...', japaneseText: '...',
  options: [{ id: 'a', text: '...' }, ...],
  correctOptionId: 'a', explanation: '...', tags: ['n5'], difficulty: 2,
}
```
