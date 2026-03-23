"use client";

import { useCallback } from "react";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { SH } from "@/lib/shared-i18n";

export function MarketingCta() {
  const { lang } = useLang();
  const t = useCallback((key: string) => SH[key]?.[lang] ?? key, [lang]);

  return (
    <section className="bg-[var(--ink)] px-6 py-[100px] text-center text-white lg:px-10">
      <div className="mx-auto max-w-[520px]">
        <h2 className="font-sans text-[clamp(28px,3.5vw,44px)] font-bold tracking-[-0.5px]">
          {t("cta_heading")}
        </h2>
        <p className="mt-4 text-lg leading-[1.6] text-white/40">
          {t("cta_body")}
        </p>
        <div className="mt-10">
          <Link
            href="https://app.qorpera.com/register"
            className="inline-block rounded-[10px] bg-white px-8 py-3.5 font-sans text-base font-semibold text-[var(--ink)] no-underline transition hover:-translate-y-px hover:bg-[#f0f0f0]"
          >
            {t("cta_button")}
          </Link>
        </div>
      </div>
    </section>
  );
}
