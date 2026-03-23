"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type Lang = "da" | "en";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "da",
  setLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("da");

  useEffect(() => {
    const stored = localStorage.getItem("qorpera-lang");
    if (stored === "da" || stored === "en") {
      setLangState(stored);
    } else {
      // Auto-detect from browser on first visit
      const browserLang = navigator.language?.toLowerCase() ?? "";
      const detected = browserLang.startsWith("da") ? "da" : "en";
      setLangState(detected);
      localStorage.setItem("qorpera-lang", detected);
    }
  }, []);

  function setLang(l: Lang) {
    setLangState(l);
    localStorage.setItem("qorpera-lang", l);
  }

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
