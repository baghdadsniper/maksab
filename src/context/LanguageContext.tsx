import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DICTIONARY, DictionaryContent, Lang } from '../i18n/dictionary';

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  const query = new URLSearchParams(window.location.search).get('lang');
  return query === 'ar' ? 'ar' : 'en';
}

interface LanguageContextValue {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  t: DictionaryContent;
  isWiping: boolean;
  toggleLanguage: () => void;
  setLanguage: (next: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [isWiping, setIsWiping] = useState(false);

  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const copy = DICTIONARY[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = copy.meta.seoTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.meta.seoDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', copy.meta.seoTitle);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', copy.meta.seoDescription);
  }, [lang, dir]);

  const setLanguage = useCallback(
    (next: Lang) => {
      if (next === lang || isWiping) return;
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url);

      if (prefersReduced) {
        setLang(next);
        return;
      }

      setIsWiping(true);
      window.setTimeout(() => {
        setLang(next);
      }, 240);
      window.setTimeout(() => {
        setIsWiping(false);
      }, 620);
    },
    [lang, isWiping]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(lang === 'en' ? 'ar' : 'en');
  }, [lang, setLanguage]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        dir,
        t: DICTIONARY[lang],
        isWiping,
        toggleLanguage,
        setLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
