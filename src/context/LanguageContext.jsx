import React, { createContext, useContext, useState } from 'react';
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from '../data/languages';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [currentLanguage, setCurrentLanguage] = useState(DEFAULT_LANGUAGE);
  const [autoTranslateEnabled, setAutoTranslateEnabled] = useState(true);

  const changeLanguage = (langCode) => {
    const found = SUPPORTED_LANGUAGES.find((l) => l.code === langCode);
    if (found) {
      setCurrentLanguage(found);
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        changeLanguage,
        autoTranslateEnabled,
        setAutoTranslateEnabled,
        supportedLanguages: SUPPORTED_LANGUAGES,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
