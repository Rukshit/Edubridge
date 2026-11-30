import React, { createContext, useContext, useState, useCallback } from 'react';
import { SUPPORTED_LANGUAGES, DEFAULT_LANGUAGE } from '../data/languages';
import { translate } from '../i18n/translations';

const LanguageContext = createContext();

const LS_KEY = 'edubridge_language';

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(LS_KEY);
    if (saved) {
      const found = SUPPORTED_LANGUAGES.find((l) => l.code === saved);
      if (found) return found;
    }
  } catch (_) {}
  return DEFAULT_LANGUAGE;
}

export function LanguageProvider({ children }) {
  const [currentLanguage, setCurrentLanguage] = useState(getInitialLanguage);
  const [autoTranslateEnabled, setAutoTranslateEnabled] = useState(true);

  const changeLanguage = useCallback((langCode) => {
    const found = SUPPORTED_LANGUAGES.find((l) => l.code === langCode);
    if (found) {
      setCurrentLanguage(found);
      try {
        localStorage.setItem(LS_KEY, langCode);
      } catch (_) {}
    }
  }, []);

  /**
   * Translation helper — use as: t('nav_attendance')
   * Optional interpolation: t('greeting', { name: 'Rukshith' })
   */
  const t = useCallback(
    (key, vars) => translate(key, currentLanguage.code, vars),
    [currentLanguage]
  );

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        changeLanguage,
        autoTranslateEnabled,
        setAutoTranslateEnabled,
        supportedLanguages: SUPPORTED_LANGUAGES,
        t,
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
