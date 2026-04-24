"use client";

import { useCallback } from "react";
import { useLang } from "@/lib/lang-context";
import { LG } from "@/lib/legal-i18n";

export function TermsClient() {
  const { lang } = useLang();
  const t = useCallback((key: string) => LG[key]?.[lang] ?? key, [lang]);

  return (
    <section className="mx-auto max-w-[720px] px-6 pb-20 pt-24">
      <h1 className="mb-8 font-sans text-[clamp(28px,4vw,40px)] font-bold tracking-[-0.5px] text-[var(--ink)]">
        {t("terms_title")}
      </h1>

      <div className="space-y-6 text-[15px] leading-relaxed text-[var(--ink-soft)]">
        <p>{t("terms_intro")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("terms_h1")}</h2>
        <p>{t("terms_s1")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("terms_h2")}</h2>
        <p>{t("terms_s2")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("terms_h3")}</h2>
        <p>{t("terms_s3")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("terms_h4")}</h2>
        <p>
          {t("terms_s4_pre")}{" "}
          <a href="/privacy" className="text-[var(--accent)] no-underline hover:underline">
            {t("terms_s4_link")}
          </a>
          .
        </p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("terms_h5")}</h2>
        <p>{t("terms_s5")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("terms_h6")}</h2>
        <p>{t("terms_s6")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("terms_h7")}</h2>
        <p>{t("terms_s7")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("terms_h8")}</h2>
        <p>{t("terms_s8")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("terms_h9")}</h2>
        <p>{t("terms_s9")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("terms_h10")}</h2>
        <p>{t("terms_s10")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("terms_h11")}</h2>
        <p>{t("terms_s11")}</p>

        <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("terms_h_contact")}</h2>
        <p>
          Qorpera ApS<br />
          {t("location")}<br />
          <a href="mailto:contact@qorpera.com" className="text-[var(--accent)] no-underline hover:underline">
            contact@qorpera.com
          </a>
        </p>

        <p className="text-[13px] text-[var(--ink-muted)]">
          {t("terms_updated")}
        </p>
      </div>
    </section>
  );
}
