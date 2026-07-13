import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translations, get } from './translations.js';

const LanguageContext = createContext(null);
const STORAGE_KEY = 'dt-lang';

function detectInitial() {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch (_) {}
  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return browser === 'ar' ? 'ar' : 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectInitial);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', dir);
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
  }, [lang, dir]);

  const t = useCallback((path, fallback) => {
    const v = get(translations[lang], path);
    if (v != null) return v;
    const en = get(translations.en, path);
    return en != null ? en : fallback ?? path;
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), []);

  const value = useMemo(() => ({ lang, dir, t, setLang, toggle, isRtl: dir === 'rtl' }), [lang, dir, t, toggle]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useT() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useT must be used within LanguageProvider');
  return ctx;
}
