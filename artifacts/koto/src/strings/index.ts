import { en } from './en';
import type { Locale } from './locale';
import { ptBR } from './pt-BR';

/**
 * Every string the interface shows, by namespace. pt-BR is the source; each other locale is typed
 * against it, so a key missing from any of them fails `tsc`, and `build` runs `tsc` first.
 */
export type Strings = typeof ptBR;

export const catalogues: Record<Locale, Strings> = { 'pt-BR': ptBR, en };
