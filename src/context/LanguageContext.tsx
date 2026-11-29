import React, { createContext, useContext, useEffect, useState } from 'react';
import { Locale, locales, LocalizedText, UIStrings } from '../locales';

const STORAGE_KEY = 'jiyeong_portfolio_locale';

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: UIStrings;
  pick: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'ko';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ko' || saved === 'en' || saved === 'zh') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return 'ko';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = locales[locale].htmlLang;
  }, [locale]);

  const value: LanguageContextValue = {
    locale,
    setLocale,
    t: locales[locale],
    pick: (text: LocalizedText) => text[locale],
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
