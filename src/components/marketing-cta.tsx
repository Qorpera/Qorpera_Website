"use client";

import { useCallback } from "react";
import { useLang } from "@/lib/lang-context";
import { SH } from "@/lib/shared-i18n";
import { FadeIn } from "@/components/motion-primitives";

export function MarketingCta() {
  const { lang } = useLang();
  const t = useCallback((key: string) => SH[key]?.[lang] ?? key, [lang]);

  return (
    <section className="border-t border-[var(--border)] px-6 py-24 text-center md:py-32 lg:px-10">
      <FadeIn>
        <div className="mx-auto max-w-[620px]">
          <p className="font-serif text-[clamp(22px,2.5vw,30px)] italic leading-[1.35] text-[var(--ink)]">
            {t("cta_heading")}
          </p>
          <p className="mt-8 font-sans text-[15px] font-medium">
            <a
              href="https://app.qorpera.com/register"
              className="text-[var(--ink)] underline-offset-[4px] decoration-[var(--ink)]/30 hover:underline"
            >
              {t("cta_button")}
            </a>
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
