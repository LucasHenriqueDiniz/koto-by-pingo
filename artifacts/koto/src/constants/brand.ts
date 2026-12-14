/**
 * The product's name and its family. Proper nouns, the same in every locale, so they live here
 * rather than in the string catalogues; a sentence that mentions the name stays in its catalogue.
 * The product was called "Koto" until 2026-12-13 (decision D12 in docs/architecture/ARCHITECTURE.md).
 */
export const APP_NAME = 'Pingo Japonês';

/** The other Pingo products, linked from the footer and the About page. */
export const PINGO_FAMILY = [
  { name: 'Pingo ENEM', href: 'https://pingoestudos.com/enem/' },
  { name: 'Pingo CNH', href: 'https://pingoestudos.com/cnh/' },
] as const;
