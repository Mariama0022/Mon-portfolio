import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../data/translations';

const STORAGE_KEY = 'mariama-language';
const LanguageContext = createContext(null);

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'fr';
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'fr' || stored === 'en') {
      return stored;
    }
  } catch {
    // Stockage local indisponible
  }
  return 'fr';
}

/**
 * Lit un texte bilingue { fr, en } tout en restant compatible
 * avec une simple chaîne de caractères.
 */
export function pickText(value, language) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value;
  return value[language] ?? value.fr ?? value.en ?? '';
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);
  const t = translations[language] || translations.fr;

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.meta.title;

    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', t.meta.description);
    }

    const ogTitleMeta = document.querySelector('meta[property="og:title"]');
    if (ogTitleMeta) {
      ogTitleMeta.setAttribute('content', t.meta.title);
    }

    const ogDescMeta = document.querySelector('meta[property="og:description"]');
    if (ogDescMeta) {
      ogDescMeta.setAttribute('content', t.meta.ogDescription);
    }

    const ogLocaleMeta = document.querySelector('meta[property="og:locale"]');
    if (ogLocaleMeta) {
      ogLocaleMeta.setAttribute('content', language === 'en' ? 'en_US' : 'fr_FR');
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Stockage local indisponible
    }
  }, [language, t]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'fr' ? 'en' : 'fr'));
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        pick: (value) => pickText(value, language),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage doit être utilisé à l’intérieur de LanguageProvider.');
  }
  return context;
}
