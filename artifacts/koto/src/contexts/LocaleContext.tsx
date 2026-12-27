import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { updateSettings } from '../services/settings/settings.local';
import { catalogues as siteCatalogues, type Strings } from '../strings';
import { pickLocale, type LanguagePreference, type Locale } from '../strings/locale';

interface LocaleContextValue {
  locale: Locale;
  strings: Strings;
  /** Saves the preference and switches the interface at once. */
  setPreference: (preference: LanguagePreference) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

interface LocaleProviderProps {
  initialLocale: Locale;
  /** What 'auto' resolves against: navigator.languages in the browser, empty in the prerender. */
  deviceLanguages: readonly string[];
  /** The installed app says some things in other words (strings/app.ts). The site's, unless given. */
  catalogues?: Record<Locale, Strings>;
  children: ReactNode;
}

export function LocaleProvider({ initialLocale, deviceLanguages, catalogues = siteCatalogues, children }: LocaleProviderProps) {
  const [locale, setLocale] = useState(initialLocale);

  const setPreference = useCallback(
    (preference: LanguagePreference) => {
      updateSettings({ language: preference });
      setLocale(pickLocale(preference, deviceLanguages));
    },
    [deviceLanguages],
  );

  // index.html ships lang="pt-BR", which is what the prerender writes; the browser corrects it.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(
    () => ({ locale, strings: catalogues[locale], setPreference }),
    [catalogues, locale, setPreference],
  );
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

function useLocaleContext(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useStrings and useLocale must be used inside <LocaleProvider>');
  return context;
}

/** The current locale's catalogue: `const t = useStrings(); t.common.nav.home`. */
export function useStrings(): Strings {
  return useLocaleContext().strings;
}

/** The current locale, for content that carries its own translations (meanings, mock exams). */
export function useLocale(): Pick<LocaleContextValue, 'locale' | 'setPreference'> {
  const { locale, setPreference } = useLocaleContext();
  return { locale, setPreference };
}
