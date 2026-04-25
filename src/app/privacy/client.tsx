"use client";

import { useCallback } from "react";
import { useLang } from "@/lib/lang-context";
import { LG } from "@/lib/legal-i18n";

/**
 * Renders a multi-paragraph i18n string. Double newlines become paragraph
 * breaks. Lines starting with "— " render as visual bullets in their own
 * indented row, so policy sections can mix prose and lists without needing
 * structured i18n data.
 */
function Body({ text }: { text: string }) {
  const paragraphs = text.split(/\n\n+/);
  return (
    <div className="space-y-4">
      {paragraphs.map((para, i) => {
        const lines = para.split("\n");
        const allBullets = lines.every((l) => l.trim().startsWith("— "));
        if (allBullets) {
          return (
            <ul key={i} className="space-y-2">
              {lines.map((line, j) => (
                <li
                  key={j}
                  className="grid grid-cols-[1.25rem_1fr] gap-x-2 text-[15px] leading-relaxed text-[var(--ink-soft)]"
                >
                  <span aria-hidden="true">—</span>
                  <span>{line.replace(/^—\s*/, "")}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="whitespace-pre-line">
            {para}
          </p>
        );
      })}
    </div>
  );
}

export function PrivacyClient() {
  const { lang } = useLang();
  const t = useCallback((key: string) => LG[key]?.[lang] ?? key, [lang]);

  return (
    <section className="mx-auto max-w-[720px] px-6 pb-20 pt-24">
      <h1 className="mb-8 font-sans text-[clamp(28px,4vw,40px)] font-bold tracking-[-0.5px] text-[var(--ink)]">
        {t("priv_title")}
      </h1>

      <div className="space-y-8 text-[15px] leading-relaxed text-[var(--ink-soft)]">
        <p>{t("priv_intro")}</p>

        <section>
          <h2 className="mb-3 font-sans text-lg font-semibold text-[var(--ink)]">
            {t("priv_h_collection")}
          </h2>
          <Body text={t("priv_collection")} />
        </section>

        <section>
          <h2 className="mb-3 font-sans text-lg font-semibold text-[var(--ink)]">
            {t("priv_h_google")}
          </h2>
          <Body text={t("priv_google")} />
        </section>

        <section>
          <h2 className="mb-3 font-sans text-lg font-semibold text-[var(--ink)]">
            {t("priv_h_storage")}
          </h2>
          <Body text={t("priv_storage")} />
        </section>

        <section>
          <h2 className="mb-3 font-sans text-lg font-semibold text-[var(--ink)]">
            {t("priv_h_subprocessors")}
          </h2>
          <Body text={t("priv_subprocessors")} />
        </section>

        <section>
          <h2 className="mb-3 font-sans text-lg font-semibold text-[var(--ink)]">
            {t("priv_h_retention")}
          </h2>
          <Body text={t("priv_retention")} />
        </section>

        <section>
          <h2 className="mb-3 font-sans text-lg font-semibold text-[var(--ink)]">
            {t("priv_h_rights")}
          </h2>
          <p>
            {t("priv_rights")}{" "}
            <a
              href="mailto:contact@qorpera.com"
              className="text-[#d25845] no-underline hover:underline"
            >
              contact@qorpera.com
            </a>{" "}
            {t("priv_rights_end")}
          </p>
        </section>

        <section>
          <h2 className="mb-3 font-sans text-lg font-semibold text-[var(--ink)]">
            {t("priv_h_changes")}
          </h2>
          <Body text={t("priv_changes")} />
        </section>

        <section>
          <h2 className="mb-3 font-sans text-lg font-semibold text-[var(--ink)]">
            {t("priv_h_contact")}
          </h2>
          <p>
            Qorpera ApS
            <br />
            {t("location")}
            <br />
            <a
              href="mailto:contact@qorpera.com"
              className="text-[#d25845] no-underline hover:underline"
            >
              contact@qorpera.com
            </a>
          </p>
        </section>

        <p className="pt-4 text-[13px] text-[var(--ink-muted)]">{t("priv_updated")}</p>
      </div>
    </section>
  );
}
