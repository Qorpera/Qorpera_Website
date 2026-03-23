"use client";

import { useCallback } from "react";
import { useLang } from "@/lib/lang-context";
import { PL } from "@/lib/platform-i18n";
import { MarketingPageShell, Section } from "@/components/marketing-page-shell";
import { FadeIn } from "@/components/motion-primitives";

/* ── Video placeholder ────────────────────────────────────────── */

function VideoPlaceholder({ label, comingSoon }: { label: string; comingSoon: string }) {
  return (
    <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-[var(--border)] bg-[#0a0a1a]">
      <div className="text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="ml-1 text-white/40">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </div>
        <p className="font-sans text-sm font-medium text-white/30">{label}</p>
        <p className="mt-1 font-mono text-[11px] text-white/15">{comingSoon}</p>
      </div>
    </div>
  );
}

/* ── Component ────────────────────────────────────────────────── */

export function PlatformClient() {
  const { lang } = useLang();
  const t = useCallback((key: string) => PL[key]?.[lang] ?? key, [lang]);

  return (
    <MarketingPageShell
      label={t("shell_label")}
      title={t("shell_title")}
      subtitle={t("shell_subtitle")}
    >
      {/* ── 1. Opsætning ──────────────────────────────────── */}
      <Section label={t("s1_label")} title={t("s1_title")}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>{t("s1_p1")}</p>
              <p>{t("s1_p2")}</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label={t("s1_video")} comingSoon={t("video_coming")} />
          </FadeIn>
        </div>
      </Section>

      {/* ── 2. Organisationskortet ─────────────────────────── */}
      <Section label={t("s2_label")} title={t("s2_title")}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>{t("s2_p1")}</p>
              <p>{t("s2_p2")}</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label={t("s2_video")} comingSoon={t("video_coming")} />
          </FadeIn>
        </div>
      </Section>

      {/* ── 3. Situationer ─────────────────────────────────── */}
      <Section label={t("s3_label")} title={t("s3_title")}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>{t("s3_p1")}</p>
              <p>{t("s3_p2")}</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label={t("s3_video")} comingSoon={t("video_coming")} />
          </FadeIn>
        </div>
      </Section>

      {/* ── 4. Rådgiveren ──────────────────────────────────── */}
      <Section label={t("s4_label")} title={t("s4_title")}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>{t("s4_p1")}</p>
              <p>{t("s4_p2")}</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label={t("s4_video")} comingSoon={t("video_coming")} />
          </FadeIn>
        </div>
      </Section>

      {/* ── 5. Godkendelser ────────────────────────────────── */}
      <Section label={t("s5_label")} title={t("s5_title")}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>{t("s5_p1")}</p>
              <p>{t("s5_p2")}</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label={t("s5_video")} comingSoon={t("video_coming")} />
          </FadeIn>
        </div>
      </Section>

      {/* ── 6. Integrationer ───────────────────────────────── */}
      <Section label={t("s6_label")} title={t("s6_title")}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>{t("s6_p1")}</p>
              <p>{t("s6_p2")}</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label={t("s6_video")} comingSoon={t("video_coming")} />
          </FadeIn>
        </div>
      </Section>

      {/* ── 7. Tillid og politikker ────────────────────────── */}
      <Section label={t("s7_label")} title={t("s7_title")}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <FadeIn className="max-w-md shrink-0">
            <div className="space-y-4 text-[var(--ink-soft)]">
              <p>{t("s7_p1")}</p>
              <p>{t("s7_p2")}</p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="flex-1">
            <VideoPlaceholder label={t("s7_video")} comingSoon={t("video_coming")} />
          </FadeIn>
        </div>
      </Section>
    </MarketingPageShell>
  );
}
