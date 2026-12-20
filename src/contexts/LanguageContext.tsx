import { useEffect as useLangEffect } from 'react';
import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

type Language = 'en' | 'am';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (text: { en: string; am: string }) => string;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return localStorage.getItem('brook-lang') === 'am' ? 'am' : 'en';
    } catch {
      return 'en';
    }
  });

  useLangEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem('brook-lang', language);
    } catch {
      /* private mode: the choice just won't be remembered */
    }
  }, [language]);
  const t = useCallback(
    (text: { en: string; am: string }) => text[language],
    [language]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'en' ? 'am' : 'en'));
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
