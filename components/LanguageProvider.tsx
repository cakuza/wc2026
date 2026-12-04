"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { COUNTRIES, RTL_LANGS, T, formatMatchDate, type Lang, LANGUAGES } from "@/lib/i18n";
import { extractLangFromPathname } from "@/lib/wwc2027/multilingualSeo";

// localStorage keys
const LANG_KEY = "wc2026-lang";
const LANG_SET_KEY = "wc2026-lang-set"; // only present when user EXPLICITLY picked a language

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  dir: "ltr" | "rtl";
  locale: string;
  t: (key: string) => string;
  country: (key: string) => string;
  formatDate: (iso: string) => string;
};

const LangContext = createContext<LangContextValue | null>(null);

function getStoredExplicitLang(): Lang | null {
  try {
    const saved = localStorage.getItem(LANG_KEY) as Lang | null;
    const wasExplicit = localStorage.getItem(LANG_SET_KEY) === "1";
    if (wasExplicit && saved && LANGUAGES.some((l) => l.code === saved)) return saved;
  } catch {
    // Storage may be blocked in audits, private modes, or hardened browsers.
  }
  return null;
}

function persistLang(newLang: Lang) {
  try {
    localStorage.setItem(LANG_KEY, newLang);
    localStorage.setItem(LANG_SET_KEY, "1");
  } catch {
    // Keep language switching functional even when storage is unavailable.
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const [storedLang, setStoredLang] = useState<Lang>("en");

  // Restore preference ONLY if the user explicitly chose one (LANG_SET_KEY flag present)
  // and is NOT on an explicitly language-prefixed SEO route (/pt/..., /tr/..., etc.).
  useEffect(() => {
    if (routeLang) return;
    const saved = getStoredExplicitLang();
    setStoredLang(saved ?? "en");
  }, [routeLang]);

  const lang: Lang = routeLang ?? storedLang;

  // Drive document lang/dir for RTL support — no localStorage write here.
  useEffect(() => {
    const dir = RTL_LANGS.includes(lang) ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang]);

  // Persist only when user explicitly picks a language via the switcher.
  const setLangAndPersist = useCallback((newLang: Lang) => {
    persistLang(newLang);
    setStoredLang(newLang);
  }, []);

  const value = useMemo<LangContextValue>(() => {
    const meta = LANGUAGES.find((l) => l.code === lang)!;
    const dir = RTL_LANGS.includes(lang) ? "rtl" : "ltr";
    return {
      lang,
      setLang: setLangAndPersist,
      dir,
      locale: meta.locale,
      t: (key: string) => T[lang]?.[key] ?? T.en[key] ?? key,
      country: (key: string) => COUNTRIES[key]?.[lang] ?? COUNTRIES[key]?.en ?? key,
      formatDate: (iso: string) => formatMatchDate(iso, meta.locale)
    };
  }, [lang, setLangAndPersist]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
