"use client";

import Link from "next/link";
import { useCallback } from "react";
import { useLang } from "@/lib/lang-context";
import { SU } from "@/lib/signup-i18n";
import { ContactForm } from "@/components/contact-form";

export function SignupClient() {
  const { lang } = useLang();
  const t = useCallback((key: string) => SU[key]?.[lang] ?? key, [lang]);

  return (
    <div className="mx-auto max-w-5xl px-6 pb-16 pt-20">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr]">
        {/* Left — message */}
        <div className="pt-4">
          <p className="font-sans text-[13px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
            {lang === "da" ? "Privat beta" : "Private beta"}
          </p>
          <h1 className="mt-3 font-sans text-4xl font-bold tracking-[-0.5px] text-[var(--ink)] sm:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 font-serif text-[22px] italic leading-[1.35] text-[var(--ink)]">
            {t("subtitle")}
          </p>

          <p className="mt-6 text-[15px] leading-relaxed text-[var(--ink-soft)]">
            {t("intro")}
          </p>

          <p className="mt-8 text-[14px]">
            <Link
              href="/"
              className="text-[var(--ink-soft)] underline-offset-[4px] decoration-[var(--ink)]/30 hover:underline"
            >
              {t("back_link")}
            </Link>
          </p>
        </div>

        {/* Right — Form */}
        <div className="rounded-2xl border border-[var(--border)] bg-white p-8">
          <h2 className="font-sans text-lg font-semibold text-[var(--ink)]">{t("form_heading")}</h2>
          <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
            {t("form_subheading")}
          </p>
          <ContactForm
            submitLabel={{ da: "Ansøg", en: "Apply" }}
            submitCompact
          />
        </div>
      </div>
    </div>
  );
}
