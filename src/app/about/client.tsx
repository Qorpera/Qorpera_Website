"use client";

import { useCallback } from "react";
import { useLang } from "@/lib/lang-context";
import { AB } from "@/lib/about-i18n";
import { FadeIn } from "@/components/motion-primitives";
import { QorperaLogo } from "@/components/qorpera-logo";

export function AboutClient() {
  const { lang } = useLang();
  const t = useCallback((key: string) => AB[key]?.[lang] ?? key, [lang]);

  const PRINCIPLES = [
    { title: t("p1_title"), text: t("p1_text") },
    { title: t("p2_title"), text: t("p2_text") },
    { title: t("p3_title"), text: t("p3_text") },
    { title: t("p4_title"), text: t("p4_text") },
    { title: t("p5_title"), text: t("p5_text") },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl px-6 pb-24 pt-10 sm:pt-16 lg:px-10">
      {/* ── Hero ───────────────────────────────────────────── */}
      <header className="border-b-[3px] border-[var(--ink)] pb-5 text-center md:pb-6">
        <FadeIn>
          <h1
            className="font-sans text-[clamp(32px,4.5vw,56px)] font-black leading-[1] tracking-[-0.04em] text-[var(--ink)]"
            style={{ WebkitTextStroke: "1.5px currentColor" }}
          >
            {lang === "da" ? "OM" : "ABOUT"}
          </h1>
        </FadeIn>
      </header>

      {/* ── Lede ───────────────────────────────────────────── */}
      <section className="py-14 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-16">
          <FadeIn>
            <h2 className="max-w-[860px] font-sans text-[clamp(28px,3.4vw,44px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-[var(--ink)]">
              {t("shell_title_a")}
              <br />
              {t("shell_title_b")}
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="max-w-[440px] font-serif text-[17px] leading-[1.55] tracking-[-0.006em] text-[var(--ink)]">
              {t("shell_subtitle")}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Problem / Insight — intertwined ─────────────────── */}
      <section className="border-b border-[var(--border)] py-20 md:py-28">
        <div className="grid grid-cols-1 gap-20 md:grid-cols-2 md:gap-16 lg:gap-24">
          <FadeIn>
            <EditorialBlock
              kicker={t("problem_label")}
              title={t("problem_title")}
              paragraphs={[t("problem_p1"), t("problem_p2"), t("problem_p3")]}
            />
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="md:pt-[260px]">
              <EditorialBlock
                kicker={t("insight_label")}
                title={t("insight_title")}
                paragraphs={[t("insight_p1"), t("insight_p2"), t("insight_p3")]}
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Philosophy — single column, pulled quote feel ───── */}
      <section className="border-b border-[var(--border)] py-20 md:py-28">
        <FadeIn>
          <div className="mx-auto max-w-[760px]">
            <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
              {t("philosophy_label")}
            </p>
            <h2 className="mt-4 font-sans text-[clamp(28px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
              {t("philosophy_title")}
            </h2>
            <div className="mt-10 space-y-6 font-serif text-[20px] leading-[1.62] tracking-[-0.006em] text-[var(--ink)]">
              <p>{t("philosophy_p1")}</p>
              <p>{t("philosophy_p2")}</p>
            </div>
            <p className="mt-10 font-serif text-[21px] italic leading-[1.45] text-[var(--ink)]">
              {t("philosophy_p3")}
            </p>
          </div>
        </FadeIn>
      </section>

      {/* ── Principles — numbered editorial list ─────────────── */}
      <section className="border-b border-[var(--border)] py-20 md:py-28">
        <FadeIn>
          <div className="mb-16 max-w-[760px]">
            <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
              {t("principles_label")}
            </p>
            <h2 className="mt-4 font-sans text-[clamp(28px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
              {t("principles_title")}
            </h2>
          </div>
        </FadeIn>
        <ol className="space-y-12">
          {PRINCIPLES.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.05}>
              <li className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-3 border-t border-[var(--border)] pt-8 md:grid-cols-[80px_1fr_2fr] md:gap-x-12">
                <span className="font-sans text-[13px] font-semibold uppercase tracking-[2px] text-[var(--ink)]/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="col-span-1 font-sans text-[20px] font-bold leading-[1.2] tracking-[-0.01em] text-[var(--ink)] md:col-span-1">
                  {p.title}
                </h3>
                <p className="col-span-2 font-serif text-[18px] leading-[1.55] text-[var(--ink)] md:col-span-1">
                  {p.text}
                </p>
              </li>
            </FadeIn>
          ))}
        </ol>
      </section>

      {/* ── Goal — closing ─────────────────────────────────── */}
      <section className="py-20 md:py-28">
        <FadeIn>
          <div className="mx-auto max-w-[760px]">
            <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
              {t("goal_label")}
            </p>
            <h2 className="mt-4 font-sans text-[clamp(28px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
              {t("goal_title")}
            </h2>
            <div className="mt-10 space-y-6 font-serif text-[20px] leading-[1.62] tracking-[-0.006em] text-[var(--ink)]">
              <p>{t("goal_p1")}</p>
              <p>{t("goal_p2")}</p>
            </div>
          </div>
        </FadeIn>
      </section>

      <FadeIn>
        <div className="flex justify-center pb-4 pt-8">
          <QorperaLogo width={80} height={80} className="text-[var(--ink)]" />
        </div>
      </FadeIn>
    </div>
  );
}

function EditorialBlock({
  kicker,
  title,
  paragraphs,
}: {
  kicker: string;
  title: string;
  paragraphs: string[];
}) {
  return (
    <div>
      <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
        {kicker}
      </p>
      <h2 className="mt-4 font-sans text-[clamp(28px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
        {title}
      </h2>
      <div className="mt-8 space-y-6 font-serif text-[20px] leading-[1.62] tracking-[-0.006em] text-[var(--ink)]">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </div>
  );
}
