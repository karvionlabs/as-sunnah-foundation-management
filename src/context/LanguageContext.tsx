"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { toBengaliNumber, toEnglishNumber } from "@/lib/utils";

type Language = "bn" | "en";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (bn: string, en: string) => string;
  formatNum: (num: number | string | undefined | null) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "bn",
  setLang: () => {},
  toggleLang: () => {},
  t: (bn: string) => bn,
  formatNum: (num) => (num !== undefined && num !== null ? String(num) : ""),
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("bn");

  // Load from URL or localStorage on mount
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang") as Language;
      if (urlLang === "en" || urlLang === "bn") {
        setLangState(urlLang);
        document.documentElement.lang = urlLang;
        localStorage.setItem("as_sunnah_lang", urlLang);
        return;
      }
      const saved = localStorage.getItem("as_sunnah_lang") as Language;
      if (saved === "en" || saved === "bn") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // ignore
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem("as_sunnah_lang", newLang);
      document.documentElement.lang = newLang;
      window.dispatchEvent(
        new CustomEvent("as_sunnah_lang_change", { detail: newLang })
      );
    } catch {
      // ignore
    }
  };

  const toggleLang = () => {
    setLang(lang === "bn" ? "en" : "bn");
  };

  // Inline translation helper
  const t = (bn: string, en: string): string => {
    return lang === "en" ? en : bn;
  };

  // Language-aware number & date string formatter (e.g. 150/2026-11-17 when en, ১৫০/২০২৬-১১-১৭ when bn)
  const formatNum = (num: number | string | undefined | null): string => {
    if (num === undefined || num === null) return "";
    if (lang === "en") return toEnglishNumber(num);
    return toBengaliNumber(num);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, formatNum }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      lang: "bn" as Language,
      setLang: () => {},
      toggleLang: () => {},
      t: (bn: string) => bn,
      formatNum: (num: number | string | undefined | null) => (num !== undefined && num !== null ? String(num) : ""),
    };
  }
  return context;
}
