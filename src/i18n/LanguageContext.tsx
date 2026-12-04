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
import {GU_TRANSLATIONS} from './translations/gu';
import {HI_TRANSLATIONS} from './translations/hi';

const STORAGE_KEY = 'paryavas_lang';

const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: EN_TRANSLATIONS,
  gu: GU_TRANSLATIONS,
  hi: HI_TRANSLATIONS,
};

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

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors
    }
  }, [language]);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: TRANSLATIONS[language],
    }),
    [language, setLanguage],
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
