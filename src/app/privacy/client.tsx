"use client";

import { useCallback } from "react";
import { useLang } from "@/lib/lang-context";
import { LG } from "@/lib/legal-i18n";

export function PrivacyClient() {
  const { lang } = useLang();
  const t = useCallback((key: string) => LG[key]?.[lang] ?? key, [lang]);

  return (
    <section className="mx-auto max-w-[720px] px-6 pb-20 pt-24">
      <h1 className="mb-8 font-sans text-[clamp(28px,4vw,40px)] font-bold tracking-[-0.5px] text-[var(--ink)]">
        {t("priv_title")}
      </h1>

      <div className="space-y-6 text-[15px] leading-relaxed text-[var(--ink-soft)]">
        <p>{t("priv_intro")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("priv_h_collection")}</h2>
        <p>{t("priv_collection")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("priv_h_storage")}</h2>
        <p>{t("priv_storage")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("priv_h_rights")}</h2>
        <p>
          {t("priv_rights")}{" "}
          <a href="mailto:contact@qorpera.com" className="text-[var(--accent)] no-underline hover:underline">
            contact@qorpera.com
          </a>{" "}
          {t("priv_rights_end")}
        </p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("priv_h_contact")}</h2>
        <p>
          Qorpera ApS<br />
          {t("location")}<br />
          <a href="mailto:contact@qorpera.com" className="text-[var(--accent)] no-underline hover:underline">
            contact@qorpera.com
          </a>
        </p>
      </div>
    </section>
  );
}
