import React, { createContext, useContext, useEffect, useState } from 'react';
import { ui } from '../data/content';

const LangContext = createContext();

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('lang') || 'es';
    } catch {
      return 'es';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* modo privado */
    }
    document.documentElement.lang = lang;
  }, [lang]);

  // Resuelve campos bilingües { es, en } y deja pasar los strings simples.
  const tx = (v) => (v && typeof v === 'object' ? v[lang] ?? v.es : v);

  return (
    <LangContext.Provider value={{ lang, setLang, tx, t: ui[lang] }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => useContext(LangContext);
