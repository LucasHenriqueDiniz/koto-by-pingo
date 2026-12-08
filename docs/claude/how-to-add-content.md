## How to add a new page

1. Create `src/pages/SomePage.tsx`
2. Export the component function with `PageHeader` + `updatePageSEO`
3. Add the route in `App.tsx`
4. Add the link in `DesktopSidebar.tsx` and `MobileBottomNav.tsx`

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
