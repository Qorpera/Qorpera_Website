"use client";

import { createContext, useContext, type ReactNode } from "react";

/* ──────────────────────────────────────────────────────────────
   Language context — English-only for now.

   The bilingual infrastructure (da/en translation maps, useLang
   hook, per-string lookups) stays in place so the site can
   re-enable Danish once the translations are properly validated.
   Until then every consumer of useLang() gets "en" and setLang
   is a no-op. Browser language detection and localStorage
   persistence are disabled — we don't want a user arriving with
   a DA locale to silently see half-translated pages.
   ────────────────────────────────────────────────────────────── */

export type Lang = "da" | "en";

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

export function LangProvider({ children }: { children: ReactNode }) {
  return (
    <LangContext.Provider value={{ lang: "en", setLang: () => {} }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
