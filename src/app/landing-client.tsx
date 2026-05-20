"use client";

import { HP } from "@/lib/homepage-i18n";
import { useLang } from "@/lib/lang-context";
import { FadeIn } from "@/components/motion-primitives";
import { WorkHomepageVisual } from "@/components/work-detail-page";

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
  const sec2Middle = t("sec2_p2");

  return (
    <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-[100px] sm:px-6 sm:pt-[176px] lg:px-10">
      <section className="pb-5 md:pb-9">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr] md:items-stretch md:gap-16">
          <FadeIn className="flex h-full flex-col justify-between gap-8">
            <h1 className="max-w-[900px] font-sans text-[clamp(32px,11vw,64px)] sm:text-[clamp(34px,4.5vw,64px)] font-black leading-[1.04] tracking-[-0.035em] text-[var(--ink)]">
              {t("hero_before")}
              <span className="block sm:whitespace-nowrap">
                {t("hero_emphasis")}
                {t("hero_after")}
              </span>
            </h1>
            <p className="font-sans text-[14px] font-medium">
              <a
                href="#argument"
                className="text-[var(--ink)] underline-offset-[4px] decoration-[var(--ink)]/30 hover:underline"
              >
                {t("hero_down")} -&gt;
              </a>
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="flex h-full">
            <div className="flex h-full max-w-[440px] flex-col justify-end">
              <p className="font-sans text-[17px] leading-[1.55] tracking-[-0.006em] text-[var(--ink)]">
                {renderEmphasis(t("sec4_sub"))}
              </p>
              <p className="mt-8 font-sans text-[14px] font-medium">
                <a
                  href="/ai-check"
                  className="text-[var(--ink)] underline underline-offset-[4px] decoration-[var(--ink)]/30"
                >
                  {t("sec4_link")} -&gt;
                </a>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section aria-label={t("visuals_work_title")} className="homepage-product-visuals">
        <div className="homepage-product-visuals-sticky">
          <div className="homepage-product-visuals-stage">
            <a
              aria-label={t("visuals_work_link")}
              className="homepage-product-visual-card group"
              href="/work"
            >
              <div className="homepage-product-visual-frame">
                <WorkHomepageVisual />
              </div>
            </a>
            <div
              aria-hidden={false}
              className="homepage-product-visuals-center"
              data-visible="true"
            >
              <h2>
                <span>Qorpera</span>
                <span>Work</span>
              </h2>
              <a href="/work">{t("visuals_work_link")}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="homepage-argument-section border-b border-[var(--border)] pb-20 pt-0 md:pb-28 md:pt-0">
        <div className="grid grid-cols-1 gap-20 md:grid-cols-2 md:gap-16 lg:gap-24">
          <FadeIn>
            <div id="argument">
              <h2 className="font-sans text-[clamp(28px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
                {t("sec2_title")}
              </h2>
              <div className="mt-8 space-y-6 font-sans text-[20px] leading-[1.62] tracking-[-0.006em] text-[var(--ink)]">
                <p>{t("sec2_p1")}</p>
                {sec2Middle ? <p>{sec2Middle}</p> : null}
                <p>{t("sec2_p3")}</p>
              </div>
              <p className="mt-10 font-serif text-[19px] italic leading-[1.45] text-[var(--ink)]">
                {t("sec2_close")}
              </p>
              <p className="mt-10 font-sans text-[14px] font-medium">
                <a
                  href="/work"
                  className="text-[var(--ink)] underline-offset-[4px] decoration-[var(--ink)]/30 hover:underline"
                >
                  {t("sec2_link")} -&gt;
                </a>
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="md:pt-[420px]">
              <h2 className="font-sans text-[clamp(28px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
                {t("sec3_title")}
              </h2>
              <div className="mt-8 space-y-6 font-sans text-[20px] leading-[1.62] tracking-[-0.006em] text-[var(--ink)]">
                <p>{t("sec3_p1")}</p>
              </div>
              <p className="mt-10 font-serif text-[19px] italic leading-[1.45] text-[var(--ink)]">
                {t("sec3_close")}
              </p>
              <p className="mt-10 font-sans text-[14px] font-medium">
                <a
                  href="/blog/Harnesses-for-Knowledge-Work"
                  className="text-[var(--ink)] underline-offset-[4px] decoration-[var(--ink)]/30 hover:underline"
                >
                  {t("sec3_link")} -&gt;
                </a>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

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
                {t("close_link")} -&gt;
              </a>
            </p>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
