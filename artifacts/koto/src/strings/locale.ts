/**
 * The languages the interface speaks, and how one is chosen. Pure: no DOM, no storage. The
 * composition root (main.tsx) reads the device languages and the saved preference and passes them
 * here; the build-time prerender always renders DEFAULT_LOCALE.
 */
export const LOCALES = ['pt-BR', 'en'] as const;

export type Locale = (typeof LOCALES)[number];

/** The product's language: what the prerendered HTML is in, and the fallback for any other device language. */
export const DEFAULT_LOCALE: Locale = 'pt-BR';

/** A locale pins the interface to it; 'auto' follows the device. Both are picked in Settings → Idioma; the default is pt-BR. */
export type LanguagePreference = 'auto' | Locale;

/** A piece of content written once per locale. Leaving a locale out fails the typecheck, and so the build. */
export type LocalizedText = Record<Locale, string>;

/** For content that reads the same in every locale, such as a Japanese answer option. */
export function sameInEveryLocale(text: string): LocalizedText {
  return { 'pt-BR': text, en: text };
}

/**
 * The locale to render. A pinned preference wins; under 'auto' the first device language that is
 * Portuguese or English decides, and any other device falls back to DEFAULT_LOCALE.
 */
export function pickLocale(preference: LanguagePreference, deviceLanguages: readonly string[]): Locale {
  if (preference !== 'auto') return preference;
  for (const tag of deviceLanguages) {
    const language = tag.toLowerCase().split('-')[0];
    if (language === 'pt') return 'pt-BR';
    if (language === 'en') return 'en';
  }
  return DEFAULT_LOCALE;
}

/** The meaning of a kana, kanji or vocabulary item in the given locale. */
export function meaningIn(item: { meaningPt: string; meaningEn: string }, locale: Locale): string {
  return locale === 'en' ? item.meaningEn : item.meaningPt;
}
