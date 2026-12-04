import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {LanguageCode, TranslationBundle} from './types';
import {EN_TRANSLATIONS} from './translations/en';

const STORAGE_KEY = 'paryavas_lang';

const loadedBundles: Partial<Record<LanguageCode, TranslationBundle>> = {
  en: EN_TRANSLATIONS,
};

async function loadTranslationBundle(lang: LanguageCode): Promise<TranslationBundle> {
  if (loadedBundles[lang]) {
    return loadedBundles[lang] as TranslationBundle;
  }
  if (lang === 'gu') {
    const mod = await import('./translations/gu');
    loadedBundles.gu = mod.GU_TRANSLATIONS;
    return mod.GU_TRANSLATIONS;
  }
  if (lang === 'hi') {
    const mod = await import('./translations/hi');
    loadedBundles.hi = mod.HI_TRANSLATIONS;
    return mod.HI_TRANSLATIONS;
  }
  return EN_TRANSLATIONS;
}

function readInitialLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'gu' || saved === 'hi') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'en';
}

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationBundle;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({children}: {children: ReactNode}) {
  const [language, setLanguageState] = useState<LanguageCode>(readInitialLanguage);
  const [bundle, setBundle] = useState<TranslationBundle>(
    () => loadedBundles[language] || EN_TRANSLATIONS,
  );

  useEffect(() => {
    let cancelled = false;
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }

    if (loadedBundles[language]) {
      setBundle(loadedBundles[language] as TranslationBundle);
    } else {
      void loadTranslationBundle(language).then((nextBundle) => {
        if (!cancelled) {
          setBundle(nextBundle);
        }
      });
    }

    return () => {
      cancelled = true;
    };
  }, [language]);

  const setLanguage = useCallback((lang: LanguageCode) => {
    if (!loadedBundles[lang]) {
      void loadTranslationBundle(lang).then((nextBundle) => {
        loadedBundles[lang] = nextBundle;
        setLanguageState(lang);
      });
      return;
    }
    setLanguageState(lang);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: bundle,
    }),
    [language, setLanguage, bundle],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
