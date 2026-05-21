"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HP } from "@/lib/homepage-i18n";
import { useLang } from "@/lib/lang-context";
import { FadeIn } from "@/components/motion-primitives";
import { AtlasHomepageVisual } from "@/components/product-detail-page";
import { WorkHomepageVisual } from "@/components/work-detail-page";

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

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function mix(from: number, to: number, amount: number) {
  return from + (to - from) * amount;
}

const HOMEPAGE_VISUAL_INITIAL_ZOOM_PROGRESS = 0.1;
const HOMEPAGE_VISUAL_HEIGHT_INCREASE = 120;

function scaleStageToWidth(frameWidth: number, frameHeight: number, stageWidth: number, stageHeight: number) {
  const scale = frameWidth / stageWidth;

  return {
    scale,
    x: 0,
    y: (frameHeight - stageHeight * scale) / 2,
  };
}

export function LandingClient() {
  const { lang } = useLang();
  const t = (key: string) => HP[key]?.[lang] ?? key;
  const homepageProductVisualsRef = useRef<HTMLElement>(null);
  const [homepageVisualProgress, setHomepageVisualProgress] = useState(HOMEPAGE_VISUAL_INITIAL_ZOOM_PROGRESS);
  const [homepageVisualLayout, setHomepageVisualLayout] = useState({
    atlasScale: "0.61",
    atlasX: "0px",
    atlasY: "53.56px",
    cardWidth: "768px",
    frameHeight: "666px",
    gap: "0px",
    radius: "4px",
    centerButtonScale: "0.86",
    centerOpacity: "1",
    centerTitleSize: "56px",
    seamOverlap: "1px",
    workScale: "0.375",
    workX: "0px",
    workY: "100.5px",
  });

  useEffect(() => {
    const section = homepageProductVisualsRef.current;

    if (!section) {
      return;
    }

    let frame = 0;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth;
      const isStackedVisualLayout = window.matchMedia("(max-width: 760px)").matches;
      const viewportHeight = window.innerHeight;
      const start = viewportHeight * 0.32;
      const end = viewportHeight * 0.16;
      const rawProgress = clamp01((start - rect.top) / (start - end));
      const progress = mix(HOMEPAGE_VISUAL_INITIAL_ZOOM_PROGRESS, 1, rawProgress);
      const radiusProgress = progress > 0.98 ? 1 : progress;
      const restGap = 0;
      const mobileFrameGutter = viewportWidth >= 640 ? 48 : 40;
      const mobileCardWidth = Math.max(0, viewportWidth - mobileFrameGutter);
      const restCardWidth = !isStackedVisualLayout
        ? Math.min(768, (viewportWidth - 40 - restGap) / 2)
        : mobileCardWidth;
      const mobileFrameHeight = Math.min(Math.max(mobileCardWidth * 0.62, 300), 440) + HOMEPAGE_VISUAL_HEIGHT_INCREASE;
      const restFrameHeight = viewportWidth >= 1024
        ? Math.min(Math.max(restCardWidth * 0.62, 320), 460) + 100 + HOMEPAGE_VISUAL_HEIGHT_INCREASE
        : !isStackedVisualLayout
          ? 400 + HOMEPAGE_VISUAL_HEIGHT_INCREASE
          : mobileFrameHeight;
      const expandedCardWidth = !isStackedVisualLayout ? viewportWidth * 0.5 : mobileCardWidth;
      const expandedGap = 0;
      const expandedFrameHeight = !isStackedVisualLayout
        ? Math.min(
            Math.max(expandedCardWidth * 0.62, 340),
            Math.min(viewportHeight * 0.58, 610),
          ) + 100 + HOMEPAGE_VISUAL_HEIGHT_INCREASE
        : mobileFrameHeight;
      const cardWidth = mix(restCardWidth, expandedCardWidth, progress);
      const frameHeight = mix(restFrameHeight, expandedFrameHeight, progress);
      const atlasStage = scaleStageToWidth(cardWidth, frameHeight, 1180, 720);
      const workStage = scaleStageToWidth(cardWidth, frameHeight, 1920, 920);
      const visualStageDrift = isStackedVisualLayout ? 0 : 120 * progress;

      setHomepageVisualProgress(progress);
      setHomepageVisualLayout({
        atlasScale: `${atlasStage.scale}`,
        atlasX: `${atlasStage.x - visualStageDrift}px`,
        atlasY: `${atlasStage.y}px`,
        cardWidth: `${cardWidth}px`,
        centerButtonScale: `${mix(0.9, 1, Math.sqrt(progress))}`,
        centerOpacity: "1",
        centerTitleSize: `${mix(56, 86, progress)}px`,
        frameHeight: `${frameHeight}px`,
        gap: `${mix(restGap, expandedGap, progress)}px`,
        radius: `${mix(4, 0, radiusProgress)}px`,
        seamOverlap: "1px",
        workScale: `${workStage.scale}`,
        workX: `${visualStageDrift}px`,
        workY: `${workStage.y}px`,
      });
    };

    const schedule = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const sec2Middle = t("sec2_p2");

  const homepageVisualStyle = {
    "--homepage-atlas-scale": homepageVisualLayout.atlasScale,
    "--homepage-atlas-x": homepageVisualLayout.atlasX,
    "--homepage-atlas-y": homepageVisualLayout.atlasY,
    "--homepage-card-gap": homepageVisualLayout.gap,
    "--homepage-card-radius": homepageVisualLayout.radius,
    "--homepage-card-seam-overlap": homepageVisualLayout.seamOverlap,
    "--homepage-center-button-scale": homepageVisualLayout.centerButtonScale,
    "--homepage-card-width": homepageVisualLayout.cardWidth,
    "--homepage-center-title-opacity": homepageVisualLayout.centerOpacity,
    "--homepage-center-title-size": homepageVisualLayout.centerTitleSize,
    "--homepage-frame-height": homepageVisualLayout.frameHeight,
    "--homepage-visual-progress": homepageVisualProgress,
    "--homepage-work-scale": homepageVisualLayout.workScale,
    "--homepage-work-x": homepageVisualLayout.workX,
    "--homepage-work-y": homepageVisualLayout.workY,
  } as CSSProperties;

  return (
    <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-[100px] sm:px-6 sm:pt-[176px] lg:px-10">
      {/* ── Hero ───────────────────────────────────────────── */}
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
                {t("hero_down")} ↓
              </a>
            </p>
          </FadeIn>
          {/* Sub-hero on the right: AI-Tjek offer */}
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
                  {t("sec4_link")} →
                </a>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Product visuals */}
      <section
        aria-label="Qorpera product visuals"
        className="homepage-product-visuals"
        ref={homepageProductVisualsRef}
        style={homepageVisualStyle}
      >
        <div className="homepage-product-visuals-sticky">
          <div className="homepage-product-visuals-stage">
            <a
              aria-label={t("visuals_cloud_link")}
              className="homepage-product-visual-card group"
              href="/cloud"
            >
              <div className="homepage-product-visual-frame">
                <AtlasHomepageVisual lang={lang} />
              </div>
            </a>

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
                <span>AI Work</span>
                <span>Integration</span>
              </h2>
              <a href="/work">
                Read More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 01 & 02 — intertwined columns ───────────────────── */}
      <section className="homepage-argument-section border-b border-[var(--border)] pb-20 pt-0 md:pb-28 md:pt-0">
        <div className="grid grid-cols-1 gap-20 md:grid-cols-2 md:gap-16 lg:gap-24">
          {/* LEFT column — 01 */}
          <FadeIn>
            <div id="argument">
              <h2 className="font-sans text-[clamp(28px,3.2vw,40px)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
                {t("sec2_title")}
              </h2>
              <div className="mt-8 space-y-6 font-sans text-[20px] leading-[1.62] tracking-[-0.006em] text-[var(--ink)]">
                <p>{t("sec2_p1")}</p>
                {sec2Middle ? (
                  <p>{sec2Middle}</p>
                ) : null}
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
                  {t("sec2_link")} →
                </a>
              </p>
            </div>
          </FadeIn>

          {/* RIGHT column — 02, offset down so the sections interleave */}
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
