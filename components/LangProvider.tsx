"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { translations, type Lang } from "@/lib/i18n";

type T = typeof translations.uz | typeof translations.en;
type LangCtx = { lang: Lang; t: T; toggle: () => void };
const LangContext = createContext<LangCtx>({
  lang: "uz",
  t: translations.uz,
  toggle: () => {},
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("uz");

  useEffect(() => {
    const saved = (localStorage.getItem("lang") as Lang) || "uz";
    setLang(saved);
  }, []);

  const toggle = () => {
    const next: Lang = lang === "uz" ? "en" : "uz";
    setLang(next);
    localStorage.setItem("lang", next);
  };

  return (
    <LangContext.Provider value={{ lang, t: translations[lang], toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
