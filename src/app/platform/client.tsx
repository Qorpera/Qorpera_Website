"use client";

import { useCallback } from "react";
import { useLang } from "@/lib/lang-context";
import { PL } from "@/lib/platform-i18n";
import { FadeIn } from "@/components/motion-primitives";
import { THUMBS } from "@/components/platform-thumbnails";

type Sec = {
  label: string;
  title: string;
  p1: string;
  p2: string;
  video: string;
};

function PlayBadge({ size = 14 }: { size?: number }) {
  return (
    <span
      className="flex items-center justify-center rounded-full bg-[var(--ink)]/85"
      style={{ width: size * 2.5, height: size * 2.5 }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path d="M8 5v14l11-7z" fill="white" />
      </svg>
    </span>
  );
}

function ThumbnailTile({
  children,
  label,
  comingSoon,
  big = false,
  kickerNumber,
  kickerLabel,
}: {
  children: React.ReactNode;
  label: string;
  comingSoon: string;
  big?: boolean;
  kickerNumber?: string;
  kickerLabel?: string;
}) {
  return (
    <div className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-[var(--border)]">
      {children}
      {/* Top-left kicker */}
      {kickerLabel && (
        <div className="pointer-events-none absolute left-4 top-4 flex items-baseline gap-3">
          {kickerNumber && (
            <span className="font-sans text-[15px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]/40">
              {kickerNumber}
            </span>
          )}
          <span className="font-sans text-[15px] font-semibold uppercase tracking-[1.5px] text-[#d25845]">
            {kickerLabel}
          </span>
        </div>
      )}
      {/* Bottom gradient + caption */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[var(--ink)]/35 via-[var(--ink)]/10 to-transparent p-4">
        <div>
          <p
            className={`font-sans font-bold text-[#d25845] ${
              big ? "text-[16px]" : "text-[14px]"
            }`}
          >
            {label}
          </p>
        </div>
        <PlayBadge size={big ? 18 : 13} />
      </div>
    </div>
  );
}

function PlatformCard({
  index,
  sec,
  videoComing,
}: {
  index: number;
  sec: Sec;
  videoComing: string;
}) {
  const Thumb = THUMBS[index];
  return (
    <FadeIn delay={(index % 3) * 0.06} className="flex flex-col">
      <ThumbnailTile
        label={sec.video}
        comingSoon={videoComing}
        kickerNumber={String(index + 1).padStart(2, "0")}
        kickerLabel={sec.label}
      >
        <Thumb />
      </ThumbnailTile>
    </FadeIn>
  );
}

/* Master demo thumbnail — Qorpera wordmark over a soft collage of the
   section icons, so the marketing video reads as "the whole thing". */
function DemoThumb() {
  const RED = "#d25845";
  const INK = "var(--ink)";
  return (
    <svg
      viewBox="0 0 1200 675"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      role="img"
    >
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--surface-warm)" />
          <stop offset="1" stopColor="var(--surface)" />
        </linearGradient>
      </defs>
      <rect width="1200" height="675" fill="url(#bg)" />
      {/* faint grid of dots as a backdrop */}
      {Array.from({ length: 12 }).map((_, r) =>
        Array.from({ length: 22 }).map((_, c) => (
          <circle
            key={`${r}-${c}`}
            cx={60 + c * 50}
            cy={70 + r * 50}
            r="1.4"
            fill={INK}
            opacity="0.18"
          />
        )),
      )}
      {/* center chip */}
      <rect
        x="460"
        y="270"
        width="280"
        height="135"
        rx="14"
        fill="white"
        stroke={INK}
        strokeWidth="3"
      />
      <text
        x="600"
        y="330"
        textAnchor="middle"
        fontFamily="var(--font-sans)"
        fontWeight="800"
        fontSize="42"
        letterSpacing="-1.5"
        fill={INK}
      >
        Qorpera
      </text>
      <text
        x="600"
        y="375"
        textAnchor="middle"
        fontFamily="var(--font-sans)"
        fontWeight="600"
        fontSize="14"
        letterSpacing="3"
        fill={RED}
      >
        A 2-MINUTE TOUR
      </text>
      {/* 6 orbiting bubbles */}
      {[
        { x: 220, y: 170 },
        { x: 990, y: 170 },
        { x: 150, y: 420 },
        { x: 1050, y: 420 },
        { x: 380, y: 560 },
        { x: 820, y: 560 },
      ].map((p, i) => (
        <g key={i}>
          <line
            x1="600"
            y1="337"
            x2={p.x}
            y2={p.y}
            stroke={INK}
            strokeWidth="1.5"
            strokeDasharray="3 6"
            opacity="0.5"
          />
          <circle
            cx={p.x}
            cy={p.y}
            r="34"
            fill="white"
            stroke={INK}
            strokeWidth="2.5"
          />
        </g>
      ))}
      {/* red accent node */}
      <circle cx="220" cy="170" r="14" fill={RED} />
    </svg>
  );
}

export function PlatformClient() {
  const { lang } = useLang();
  const t = useCallback((key: string) => PL[key]?.[lang] ?? key, [lang]);

  const SECTIONS: Sec[] = [1, 2, 3, 4, 5, 6, 7].map((n) => ({
    label: t(`s${n}_label`),
    title: t(`s${n}_title`),
    p1: t(`s${n}_p1`),
    p2: t(`s${n}_p2`),
    video: t(`s${n}_video`),
  }));

  return (
    <div className="mx-auto w-full max-w-7xl px-6 pb-24 pt-10 sm:pt-16 lg:px-10">
      {/* ── Hero ───────────────────────────────────────────── */}
      <header className="border-b-[3px] border-[var(--ink)] pb-5 text-center md:pb-6">
        <FadeIn>
          <h1
            className="font-sans text-[clamp(32px,4.5vw,56px)] font-black leading-[1] tracking-[-0.04em] text-[var(--ink)]"
            style={{ WebkitTextStroke: "1.5px currentColor" }}
          >
            {lang === "da" ? "PLATFORMEN" : "PLATFORM"}
          </h1>
        </FadeIn>
      </header>

      {/* ── Demo video (full platform tour) ────────────────── */}
      <section className="pt-14 pb-16 md:pt-20 md:pb-24">
        <FadeIn>
          <div className="mx-auto max-w-4xl">
            <p className="mb-5 font-sans text-[clamp(28px,3.2vw,40px)] font-bold tracking-[-0.02em] text-[var(--ink)]">
              {t("demo_kicker")}
            </p>
            <ThumbnailTile
              label={t("demo_label")}
              comingSoon={t("video_coming")}
              big
            >
              <DemoThumb />
            </ThumbnailTile>
          </div>
        </FadeIn>
      </section>

      {/* ── Sections grid ──────────────────────────────────── */}
      <section className="border-t border-[var(--border)] py-16 md:py-20">
        <FadeIn>
          <p className="mb-10 font-sans text-[18px] font-semibold uppercase tracking-[1.5px] text-[var(--ink)]">
            {t("grid_kicker")}
          </p>
        </FadeIn>
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
          {SECTIONS.map((sec, i) => (
            <PlatformCard
              key={i}
              index={i}
              sec={sec}
              videoComing={t("video_coming")}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
