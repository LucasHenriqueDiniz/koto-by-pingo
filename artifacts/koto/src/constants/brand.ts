/**
 * The product's name and its family. Proper nouns, the same in every locale, so they live here
 * rather than in the string catalogues; a sentence that mentions the name stays in its catalogue.
 * The product was called "Koto" until 2026-12-13 (decision D12 in docs/architecture/ARCHITECTURE.md).
 */
export const APP_NAME = 'Pingo Japonês';

/**
 * The name as the header draws it, like the rest of the family: the red word "Pingo" and the
 * product in a black tag after it ("Pingo ENEM", "Pingo CNH" on pingoestudos.com).
 */
export const BRAND_WORD = 'Pingo';
/** The logo's head: the family header's own file (concursos-app, public/site/pingo-icon-96.webp). */
export const BRAND_LOGO_ICON = '/pingo-logo-96.webp';
export const BRAND_TAG = 'Japonês';

/**
 * Pingo's sticker head on the brand red: the mark beside the name in the header, the footer and the
 * About page, and the same drawing as the favicon and the Android icon (docs/claude/brand.md).
 */
export const BRAND_ICON = '/pingo-icon-128.webp';

/** The other Pingo products, linked from the footer and the About page. */
export const PINGO_FAMILY = [
  { name: 'Pingo ENEM', short: 'ENEM', href: 'https://pingoestudos.com/enem/' },
  { name: 'Pingo CNH', short: 'CNH', href: 'https://pingoestudos.com/cnh/' },
] as const;
