"use client";

import { useCallback } from "react";
import { useLang } from "@/lib/lang-context";
import { AB } from "@/lib/about-i18n";
import { MarketingPageShell, Section } from "@/components/marketing-page-shell";
import {
  FadeIn,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion-primitives";
import { QorperaLogo } from "@/components/qorpera-logo";

/* ── Component ─────────────────────────────────────────────────── */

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
    <MarketingPageShell
      label={t("shell_label")}
      title={t("shell_title")}
      subtitle={t("shell_subtitle")}
    >
      {/* ── Why we started ───────────────────────────────────── */}
      <Section label={t("problem_label")} title={t("problem_title")}>
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>{t("problem_p1")}</p>
            <p>{t("problem_p2")}</p>
            <p>{t("problem_p3")}</p>
            <p>{t("problem_p4")}</p>
          </div>
        </FadeIn>
      </Section>

      {/* ── The insight ──────────────────────────────────────── */}
      <Section label={t("insight_label")} title={t("insight_title")}>
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>{t("insight_p1")}</p>
            <p>{t("insight_p2")}</p>
            <p>{t("insight_p3")}</p>
          </div>
        </FadeIn>
      </Section>

      {/* ── Philosophy ────────────────────────────────────────── */}
      <Section label={t("philosophy_label")} title={t("philosophy_title")}>
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>{t("philosophy_p1")}</p>
            <p>{t("philosophy_p2")}</p>
            <p>{t("philosophy_p3")}</p>
          </div>
        </FadeIn>
      </Section>

      {/* ── What we believe ──────────────────────────────────── */}
      <Section label={t("principles_label")} title={t("principles_title")}>
        <StaggerGroup className="space-y-4" stagger={0.08}>
          {PRINCIPLES.map((p) => (
            <StaggerItem key={p.title}>
              <div className="rounded-[var(--radius)] border border-[var(--border)] bg-white p-6">
                <h3 className="font-sans text-[15px] font-semibold text-[var(--ink)]">
                  {p.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[var(--ink-soft)]">
                  {p.text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>

      {/* ── Where we're going ────────────────────────────────── */}
      <Section label={t("goal_label")} title={t("goal_title")}>
        <FadeIn>
          <div className="max-w-2xl space-y-4 text-[var(--ink-soft)]">
            <p>{t("goal_p1")}</p>
            <p>{t("goal_p2")}</p>
          </div>
        </FadeIn>
      </Section>

      {/* ── Logo mark ────────────────────────────────────────── */}
      <FadeIn>
        <div className="flex justify-center py-20">
          <QorperaLogo width={120} height={120} className="text-[var(--ink)]" />
        </div>
      </FadeIn>
    </MarketingPageShell>
  );
}
