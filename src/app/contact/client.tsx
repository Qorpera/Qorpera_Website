"use client";

import { useCallback } from "react";
import { useLang } from "@/lib/lang-context";
import { CT } from "@/lib/contact-i18n";
import { ContactForm } from "@/components/contact-form";

function InfoRow({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-glow)] text-[var(--accent)]">
        {icon}
      </div>
      <div>
        <h3 className="font-sans text-sm font-medium text-[var(--ink)]">{title}</h3>
        <p className="mt-0.5 text-[13px] text-[var(--ink-muted)]">{description}</p>
      </div>
    </div>
  );
}

export function ContactClient() {
  const { lang } = useLang();
  const t = useCallback((key: string) => CT[key]?.[lang] ?? key, [lang]);

  return (
    <div className="mx-auto max-w-5xl px-6 pb-16 pt-20">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr]">
        {/* Left — Info */}
        <div className="pt-4">
          <h1 className="font-sans text-4xl font-bold tracking-[-0.5px] text-[var(--ink)]">
            {t("heading_1")}
            <br />
            <span className="text-[var(--accent)]">{t("heading_2")}</span>
          </h1>

          <p className="mt-5 text-[15px] leading-relaxed text-[var(--ink-soft)]">
            {t("intro")}
          </p>

          <div className="mt-10 space-y-6">
            <InfoRow
              icon={
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              }
              title={t("info1_title")}
              description={t("info1_desc")}
            />
            <InfoRow
              icon={
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              }
              title={t("info2_title")}
              description={t("info2_desc")}
            />
            <InfoRow
              icon={
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18" />
                  <path d="M9 21V9" />
                </svg>
              }
              title={t("info3_title")}
              description={t("info3_desc")}
            />
          </div>
        </div>

        {/* Right — Form */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-8">
          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("form_heading")}</h2>
          <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
            {t("form_subheading")}
          </p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
