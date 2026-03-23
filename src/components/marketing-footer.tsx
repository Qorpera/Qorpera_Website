"use client";

import { useCallback } from "react";
import { useLang } from "@/lib/lang-context";
import { SH } from "@/lib/shared-i18n";

export function MarketingFooter() {
  const { lang, setLang } = useLang();
  const t = useCallback((key: string) => SH[key]?.[lang] ?? key, [lang]);

  return (
    <footer className="border-t border-[var(--border)] py-10 text-center font-sans text-[13px] leading-relaxed text-[var(--ink-muted)]">
      <p>
        Qorpera ApS · CVR: 44 XX XX XX ·{" "}
        <a href="mailto:jonas@qorpera.com" className="text-[var(--ink-soft)] no-underline hover:text-[var(--ink)]">
          jonas@qorpera.com
        </a>
      </p>
      <p className="mt-1">
        {t("footer_data")}
      </p>
      <p className="mt-1">
        {t("footer_location")} ·{" "}
        <a href="/privacy" className="text-[var(--ink-soft)] no-underline hover:text-[var(--ink)]">
          {t("footer_privacy")}
        </a>
        {" · "}
        <a href="/terms" className="text-[var(--ink-soft)] no-underline hover:text-[var(--ink)]">
          {t("footer_terms")}
        </a>
        {" · "}
        <button
          onClick={() => setLang(lang === "da" ? "en" : "da")}
          className="cursor-pointer border-none bg-transparent p-0 font-sans text-[13px] text-[var(--ink-soft)] transition hover:text-[var(--ink)]"
        >
          {lang === "da" ? "English" : "Dansk"}
        </button>
      </p>
    </footer>
  );
}
