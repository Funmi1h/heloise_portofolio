"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { Locale, translations } from "@/lib/translations";

type LanguageContextValue = {
  locale: Locale;
  toggleLanguage: () => void;
  t: (typeof translations)[Locale];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  // Relit la langue mémorisée côté navigateur uniquement
  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-locale");
    if (saved === "fr" || saved === "en") {
      setLocale(saved);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("portfolio-locale", locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const toggleLanguage = () => {
    setLocale((prev) => (prev === "en" ? "fr" : "en"));
  };

  return (
    <LanguageContext.Provider
      value={{ locale, toggleLanguage, t: translations[locale] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage doit être utilisé dans LanguageProvider");
  }
  return context;
}