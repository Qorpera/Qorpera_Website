"use client";

import { HP } from "@/lib/homepage-i18n";
import { useLang } from "@/lib/lang-context";
import { FadeIn } from "@/components/motion-primitives";

/* ──────────────────────────────────────────────────────────────
   Landing — editorial.

   Hero + sub-hero (AI-Tjek offer), then 01 and 02 side-by-side
   with 02 offset downward so the reader's eye can interlace the
   two arguments as they scroll. One quiet closing link.
   ────────────────────────────────────────────────────────────── */

/** Renders *text* as bold+italic. Used in sub-hero copy. */
function renderEmphasis(input: string) {
  return input.split(/(\*[^*]+\*)/).map((part, i) => {
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <strong key={i} className="font-bold italic">
          {part.slice(1, -1)}
        </strong>
      );
    }
    return part;
  });
}

export function LandingClient() {
  const { lang } = useLang();
  const t = (key: string) => HP[key]?.[lang] ?? key;

  return (
    <div className="mx-auto w-full max-w-7xl px-6 pb-24 pt-10 sm:pt-16 lg:px-10">
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="border-b-[3px] border-[var(--ink)] pb-10 md:pb-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-16">
          <FadeIn>
            <h1 className="max-w-[860px] font-sans text-[clamp(30px,4vw,54px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-[var(--ink)]">
              {t("hero_before")}
              <span className="whitespace-nowrap underline decoration-[var(--ink)]/50 underline-offset-[10px] decoration-[3px]">
                {t("hero_emphasis")}
              </span>
              {t("hero_after")}
            </h1>
            <p className="mt-6 max-w-[560px] font-sans text-[15.5px] leading-[1.55] text-[var(--ink-soft)]">
              {t("hero_purpose_pre")}
              <a
                href="/privacy"
                className="text-[var(--ink)] underline underline-offset-[3px] decoration-[var(--ink)]/30 hover:decoration-[var(--ink)]"
              >
                {t("hero_purpose_privacy")}
              </a>
              {t("hero_purpose_after")}
            </p>
            <p className="mt-8 font-sans text-[14px] font-medium">
              <a
                href="#argument"
                className="text-[var(--ink)] underline-offset-[4px] decoration-[var(--ink)]/30 hover:underline"
              >
                {t("hero_down")} ↓
              </a>
            </p>
          </FadeIn>
          {/* Sub-hero on the right: AI-Tjek offer */}
          <FadeIn delay={0.1}>
            <div className="max-w-[440px] md:pb-1">
              <p className="font-serif text-[17px] leading-[1.55] tracking-[-0.006em] text-[var(--ink)]">
                {renderEmphasis(t("sec4_sub"))}
              </p>
              <p className="mt-4 font-sans text-[14px] font-medium">
                <a
                  href="/ai-check"
                  className="text-[var(--ink)] underline underline-offset-[4px] decoration-[var(--ink)]/30"
                >
                  {t("sec4_link")} →
                </a>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 01 & 02 — intertwined columns ───────────────────── */}
      <section className="border-b border-[var(--border)] py-20 md:py-28">
        <div className="grid grid-cols-1 gap-20 md:grid-cols-2 md:gap-16 lg:gap-24">
          {/* LEFT column — 01 */}
          <FadeIn>
            <div id="argument">
              <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
                {t("sec2_kicker")}
              </p>
              <h2 className="mt-4 font-sans text-[clamp(28px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
                {t("sec2_title")}
              </h2>
              <div className="mt-8 space-y-6 font-serif text-[20px] leading-[1.62] tracking-[-0.006em] text-[var(--ink)]">
                <p>{t("sec2_p1")}</p>
                <p>{t("sec2_p2")}</p>
                <p>{t("sec2_p3")}</p>
              </div>
              <p className="mt-10 font-serif text-[19px] italic leading-[1.45] text-[var(--ink)]">
                {t("sec2_close")}
              </p>
              <p className="mt-10 font-sans text-[14px] font-medium">
                <a
                  href="/blog/Harnesses-for-Knowledge-Work"
                  className="text-[var(--ink)] underline-offset-[4px] decoration-[var(--ink)]/30 hover:underline"
                >
                  {t("sec2_link")} →
                </a>
              </p>
            </div>
          </FadeIn>

          {/* RIGHT column — 02, offset down so the sections interleave */}
          <FadeIn delay={0.08}>
            <div className="md:pt-[420px]">
              <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
                {t("sec3_kicker")}
              </p>
              <h2 className="mt-4 font-sans text-[clamp(28px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
                {t("sec3_title")}
              </h2>
              <div className="mt-8 space-y-6 font-serif text-[20px] leading-[1.62] tracking-[-0.006em] text-[var(--ink)]">
                <p>{t("sec3_p1")}</p>
              </div>
              <p className="mt-10 font-serif text-[19px] italic leading-[1.45] text-[var(--ink)]">
                {t("sec3_close")}
              </p>
              <p className="mt-10 font-sans text-[14px] font-medium">
                <a
                  href="/platform"
                  className="text-[var(--ink)] underline-offset-[4px] decoration-[var(--ink)]/30 hover:underline"
                >
                  {t("sec3_link")} →
                </a>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Closing ────────────────────────────────────────── */}
      <section className="py-20 text-center md:py-28">
        <FadeIn>
          <div className="mx-auto max-w-[620px]">
            <p className="font-serif text-[clamp(22px,2.5vw,30px)] italic leading-[1.35] text-[var(--ink)]">
              {t("close_title")}
            </p>
            <p className="mt-8 font-sans text-[15px] font-medium">
              <a
                href="/signup"
                className="text-[var(--ink)] underline-offset-[4px] decoration-[var(--ink)]/30 hover:underline"
              >
                {t("close_link")} →
              </a>
            </p>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
