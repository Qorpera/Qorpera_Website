"use client";

import { useCallback } from "react";
import { useLang } from "@/lib/lang-context";
import { LG } from "@/lib/legal-i18n";

/** Same renderer as privacy — see /privacy/client.tsx for details. */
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

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 font-sans text-lg font-semibold text-[var(--ink)]">
      {children}
    </h2>
  );
}

export function TermsClient() {
  const { lang } = useLang();
  const t = useCallback((key: string) => LG[key]?.[lang] ?? key, [lang]);

  return (
    <section className="mx-auto max-w-[720px] px-6 pb-20 pt-24">
      <h1 className="mb-8 font-sans text-[clamp(28px,4vw,40px)] font-bold tracking-[-0.5px] text-[var(--ink)]">
        {t("terms_title")}
      </h1>

      <div className="space-y-8 text-[15px] leading-relaxed text-[var(--ink-soft)]">
        <p>{t("terms_intro")}</p>

        <section>
          <H2>{t("terms_h1")}</H2>
          <Body text={t("terms_s1")} />
        </section>

        <section>
          <H2>{t("terms_h_acceptable")}</H2>
          <Body text={t("terms_acceptable")} />
        </section>

        <section>
          <H2>{t("terms_h2")}</H2>
          <Body text={t("terms_s2")} />
        </section>

        <section>
          <H2>{t("terms_h3")}</H2>
          <Body text={t("terms_s3")} />
        </section>

        <section>
          <H2>{t("terms_h4")}</H2>
          <p>
            {t("terms_s4_pre")}{" "}
            <a
              href="/privacy"
              className="text-[#d25845] no-underline hover:underline"
            >
              {t("terms_s4_link")}
            </a>
            .
          </p>
        </section>

        <section>
          <H2>{t("terms_h5")}</H2>
          <Body text={t("terms_s5")} />
        </section>

        <section>
          <H2>{t("terms_h6")}</H2>
          <Body text={t("terms_s6")} />
        </section>

        <section>
          <H2>{t("terms_h_ip")}</H2>
          <Body text={t("terms_ip")} />
        </section>

        <section>
          <H2>{t("terms_h7")}</H2>
          <Body text={t("terms_s7")} />
        </section>

        <section>
          <H2>{t("terms_h8")}</H2>
          <Body text={t("terms_s8")} />
        </section>

        <section>
          <H2>{t("terms_h9")}</H2>
          <Body text={t("terms_s9")} />
        </section>

        <section>
          <H2>{t("terms_h10")}</H2>
          <Body text={t("terms_s10")} />
        </section>

        <section>
          <H2>{t("terms_h11")}</H2>
          <Body text={t("terms_s11")} />
        </section>

        <section>
          <H2>{t("terms_h_contact")}</H2>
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

        <p className="pt-4 text-[13px] text-[var(--ink-muted)]">{t("terms_updated")}</p>
      </div>
    </section>
  );
}
