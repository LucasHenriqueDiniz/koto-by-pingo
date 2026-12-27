/**
 * The product's name and its family. Proper nouns, the same in every locale, so they live here
 * rather than in the string catalogues; a sentence that mentions the name stays in its catalogue.
 * The product was called "Koto" until 2026-12-13 (decision D12 in docs/architecture/ARCHITECTURE.md).
 */
export const APP_NAME = 'Pingo Japonês';

/** The first word of the name, as the logo draws it; the second is the area's tag (family/family.ts). */
export const BRAND_WORD = 'Pingo';

/**
 * Pingo's sticker head on the brand red: the mark on the About page, and the same drawing as the favicon and the
 * Android icon (docs/claude/brand.md). The header's is the family's, on this area's colour (family/family.ts).
 */
export const BRAND_ICON = '/pingo-icon-128.webp';
