"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FadeIn } from "@/components/motion-primitives";
import { useLang } from "@/lib/lang-context";

type PlatformKey = "atlas" | "work";

type TutorialItem = {
  duration: string;
  title: string;
  body: string;
};

type PlatformContent = {
  name: string;
  videoTitle: string;
  videoMeta: string;
  features: readonly TutorialItem[];
  cta: string;
  back: string;
};

const COPY = {
  en: {
    title: "Platform walkthroughs.",
    switchLabel: "Choose platform",
    featureHeading: "Detailed feature tutorials",
    platforms: {
      atlas: {
        name: "Atlas",
        videoTitle: "Qorpera Atlas",
        videoMeta: "Platform walkthrough",
        features: [
          {
            duration: "2 min",
            title: "Company search",
            body:
              "Find an existing Danish company profile and understand which sources are already available.",
          },
          {
            duration: "3 min",
            title: "Private workspace setup",
            body:
              "Move from public profile to private workspace with company-specific data and controlled access.",
          },
          {
            duration: "4 min",
            title: "Evidence-backed answers",
            body:
              "See how Atlas keeps answers tied to documents, events, customers, people, and operating memory.",
          },
          {
            duration: "4 min",
            title: "Competitor comparison",
            body:
              "Compare a company result against local peers and produce a short report grounded in known sources.",
          },
        ],
        cta: "Try Qorpera Atlas",
        back: "Read more",
      },
      work: {
        name: "Work",
        videoTitle: "Qorpera Work",
        videoMeta: "Platform walkthrough",
        features: [
          {
            duration: "2 min",
            title: "Situation feed",
            body:
              "Scan changes, risks, follow-ups, and opportunities that Qorpera has detected across connected tools.",
          },
          {
            duration: "3 min",
            title: "Draft review",
            body:
              "Review generated work with attached evidence, uncertainty, and the reasoning behind the recommendation.",
          },
          {
            duration: "4 min",
            title: "Approval controls",
            body:
              "Keep humans in charge with approval surfaces designed for repeated operational supervision.",
          },
          {
            duration: "4 min",
            title: "Work packages",
            body:
              "Prepare longer pieces of work that combine documents, messages, tasks, and next-step plans.",
          },
        ],
        cta: "Try Qorpera Work",
        back: "Back to Work",
      },
    },
  },
  da: {
    title: "Platform walkthroughs.",
    switchLabel: "Vælg platform",
    featureHeading: "Detaljerede feature-tutorials",
    platforms: {
      atlas: {
        name: "Atlas",
        videoTitle: "Qorpera Atlas",
        videoMeta: "Platform walkthrough",
        features: [
          {
            duration: "2 min",
            title: "Virksomhedssøgning",
            body:
              "Find en eksisterende dansk virksomhedsprofil og forstå hvilke kilder der allerede er tilgængelige.",
          },
          {
            duration: "3 min",
            title: "Privat workspace",
            body:
              "Gå fra offentlig profil til privat arbejdsrum med virksomhedsspecifik data og kontrolleret adgang.",
          },
          {
            duration: "4 min",
            title: "Evidensbundne svar",
            body:
              "Se hvordan Atlas holder svar bundet til dokumenter, events, kunder, mennesker og virksomhedshukommelse.",
          },
          {
            duration: "4 min",
            title: "Konkurrentanalyse",
            body:
              "Sammenlign en virksomheds resultater med lokale peers og lav en kort rapport baseret på kendte kilder.",
          },
        ],
        cta: "Prøv Qorpera Atlas",
        back: "Læs mere",
      },
      work: {
        name: "Work",
        videoTitle: "Qorpera Work",
        videoMeta: "Platform walkthrough",
        features: [
          {
            duration: "2 min",
            title: "Situationsfeed",
            body:
              "Scan ændringer, risici, opfølgninger og muligheder som Qorpera har opdaget på tværs af forbundne værktøjer.",
          },
          {
            duration: "3 min",
            title: "Udkastgennemgang",
            body:
              "Gennemgå genereret arbejde med tilknyttet evidens, usikkerhed og ræsonnementet bag anbefalingen.",
          },
          {
            duration: "4 min",
            title: "Godkendelseskontrol",
            body:
              "Hold mennesker i kontrol med godkendelsesflader designet til gentagen operationel supervision.",
          },
          {
            duration: "4 min",
            title: "Arbejdspakker",
            body:
              "Forbered længere stykker arbejde der kombinerer dokumenter, beskeder, opgaver og næste skridt.",
          },
        ],
        cta: "Prøv Qorpera Work",
        back: "Tilbage til Work",
      },
    },
  },
} as const;

function isPlatform(value: string | null): value is PlatformKey {
  return value === "atlas" || value === "work";
}

function TutorialTile({
  item,
  index,
  large = false,
}: {
  item: TutorialItem;
  index: number;
  large?: boolean;
}) {
  return (
    <article
      className={
        large
          ? "group grid min-h-[420px] grid-rows-[1fr_auto] border border-[rgba(15,17,23,0.22)] bg-[var(--surface-warm)] p-7 transition hover:bg-white sm:p-8"
          : "grid min-h-[300px] grid-rows-[1fr_auto] border border-[var(--border)] bg-[rgba(251,250,247,0.72)] p-6"
      }
    >
      <div>
        <div className="flex items-center justify-between gap-4 font-sans text-[12px] font-bold uppercase tracking-[2px] text-[#d25845]">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>{item.duration}</span>
        </div>
        <h3
          className={
            large
              ? "mt-8 max-w-[440px] font-sans text-[clamp(30px,3.4vw,48px)] font-bold leading-[0.98] tracking-[-0.04em] text-[var(--ink)]"
              : "mt-6 max-w-[340px] font-sans text-[clamp(24px,2.5vw,34px)] font-bold leading-[1] tracking-[-0.035em] text-[var(--ink)]"
          }
        >
          {item.title}
        </h3>
      </div>
      <p className="mt-8 max-w-[440px] text-[15px] leading-relaxed text-[var(--ink-soft)]">
        {item.body}
      </p>
    </article>
  );
}

function AtlasHomeThumbnail() {
  return (
    <div className="tutorial-video-frame group relative aspect-video min-h-[520px] overflow-hidden border border-[var(--ink)] bg-[#f5f5f7] text-white">
      <div className="tutorial-video-artboard tutorial-atlas-artboard absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.86)_0%,rgba(255,255,255,0)_34%),radial-gradient(circle_at_78%_12%,rgba(255,255,255,0.92)_0,rgba(255,255,255,0)_28%),radial-gradient(circle_at_22%_88%,rgba(225,230,239,0.72)_0,rgba(245,245,247,0)_36%)]" />
        <div className="absolute inset-[7%] overflow-hidden rounded-[20px] border border-[rgba(98,104,119,0.26)] bg-white shadow-[0_34px_90px_-46px_rgba(15,17,23,0.72)]">
        <div className="absolute inset-x-0 top-0 h-10 border-b border-[rgba(98,104,119,0.16)] bg-white">
          <div className="absolute left-4 top-1/2 flex -translate-y-1/2 gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)]" />
          </div>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-sans text-[11px] font-semibold text-[rgba(47,54,70,0.58)]">
            Qorpera Atlas
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 top-10 overflow-hidden rounded-b-[18px] bg-[#090909] shadow-[0_18px_42px_-30px_rgba(15,17,23,0.8)]">
          <div className="relative h-full overflow-hidden rounded-b-[18px] bg-[#0b0b0c]">
            <div className="absolute inset-x-0 top-0 z-10 h-[58px] bg-[#0d0d0d]">
              <div className="absolute inset-x-7 bottom-0 flex items-end gap-3 font-sans text-[10px] font-bold">
                <span className="mb-[10px] mr-2 text-white">Qorpera Atlas</span>
                <span className="mb-[8px] grid h-7 w-7 place-items-center rounded-lg bg-white/10">
                  <span className="h-2.5 w-2.5 rounded-[2px] border border-white/72" />
                </span>
                <span className="mb-[8px] grid h-7 w-7 place-items-center rounded-lg bg-white/5">
                  <span className="grid grid-cols-2 gap-[2px]">
                    <span className="h-2 w-2 border border-white/58" />
                    <span className="h-2 w-2 border border-white/58" />
                  </span>
                </span>
                <div className="relative ml-2 flex h-9 min-w-[134px] items-center gap-2 rounded-t-[7px] bg-[#fbfaf6] px-3 text-[#111111]">
                  <span className="pointer-events-none absolute -left-[8px] bottom-0 h-[8px] w-[8px] bg-[#fbfaf6]" />
                  <span className="pointer-events-none absolute -left-[16px] bottom-0 h-[16px] w-[16px] rounded-br-[12px] bg-[#0d0d0d]" />
                  <span className="pointer-events-none absolute -right-[8px] bottom-0 h-[8px] w-[8px] bg-[#fbfaf6]" />
                  <span className="pointer-events-none absolute -right-[16px] bottom-0 h-[16px] w-[16px] rounded-bl-[12px] bg-[#0d0d0d]" />
                  <span className="relative grid h-4 w-4 place-items-center">
                    <svg className="h-[11px] w-[11px]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3.5 4.2h9v5.7h-5l-2.4 2.2V9.9H3.5z"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.4"
                      />
                    </svg>
                  </span>
                  <span className="relative">New chat</span>
                  <span className="relative ml-auto text-[#111111]/58">...</span>
                </div>
                <span className="mb-[10px] ml-1 text-white">New +</span>
                <span className="mb-[9px] ml-auto text-[15px] leading-none text-white/70">⚙</span>
                <span className="mb-[7px] rounded-full border border-white/22 px-4 py-2 text-white">Log In</span>
              </div>
            </div>
            <div className="absolute inset-x-4 bottom-4 top-[58px] overflow-hidden rounded-xl bg-[#fbfaf6] text-[var(--ink)]">
            <div className="absolute left-1/2 top-[43%] w-[min(540px,66%)] -translate-x-1/2 -translate-y-1/2 text-center">
              <h2 className="font-serif text-[clamp(24px,3.7vw,46px)] leading-none text-[var(--ink)]">
                What should we work on?
              </h2>
              <p className="mt-4 font-sans text-[12px] text-[var(--ink-muted)]">
                Chat inside one of 13 available Danish companies
              </p>
              <div className="mx-auto mt-5 flex h-12 max-w-[590px] items-center gap-4 rounded-xl bg-white px-5 text-left shadow-[0_22px_70px_-42px_rgba(15,17,23,0.65),inset_0_0_0_1px_rgba(15,17,23,0.14)]">
                <span className="text-[22px] text-[var(--ink-muted)]">+</span>
                <span className="flex-1 font-sans text-[13px] text-[var(--ink-soft)]">Add company extension</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--border)] text-white">↑</span>
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-2 font-sans text-[11px] text-[var(--ink)]">
                <span className="rounded-md border border-[var(--border)] bg-white px-3 py-1.5">Add company extension</span>
                <span className="rounded-md border border-[var(--border)] bg-white px-3 py-1.5">List all companies in Copenhagen</span>
                <span className="rounded-md border border-[var(--border)] bg-white px-3 py-1.5">Get help on a task</span>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-[linear-gradient(180deg,rgba(15,17,23,0)_0%,rgba(15,17,23,0.24)_44%,rgba(15,17,23,0.48)_100%)]" />
      <div className="pointer-events-none absolute bottom-7 left-7 right-7 sm:bottom-9 sm:left-9 sm:right-9">
        <h2 className="font-sans text-[clamp(44px,8vw,112px)] font-black leading-[0.9] tracking-[-0.01em] text-white [text-shadow:0_2px_18px_rgba(15,17,23,0.62)]">
          Qorpera Atlas
        </h2>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-[var(--ink)] text-white shadow-[0_24px_60px_-32px_rgba(0,0,0,0.65)] transition group-hover:scale-105">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </div>
      </div>
      </div>
    </div>
  );
}

function GenericPlatformThumbnail({ active }: { active: PlatformContent }) {
  return (
    <div className="tutorial-video-frame group relative aspect-video min-h-[520px] overflow-hidden border border-[var(--ink)] bg-[var(--ink)] text-white">
      <div className="tutorial-video-artboard tutorial-work-artboard absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(251,250,247,0.12),rgba(251,250,247,0.02)_42%,rgba(210,88,69,0.22))]" />
        <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(255,255,255,0.11)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.09)_1px,transparent_1px)] [background-size:54px_54px]" />
        <div className="absolute left-[9%] top-[14%] h-[42%] w-[36%] border border-white/26 bg-white/8" />
        <div className="absolute bottom-[16%] right-[10%] h-[28%] w-[34%] border border-white/20 bg-white/6" />
        <div className="absolute left-[50%] top-[48%] h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/18" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-[var(--ink)] shadow-[0_24px_60px_-32px_rgba(0,0,0,0.65)] transition group-hover:scale-105">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </div>
        </div>
        <div className="absolute left-7 top-6 font-sans text-[12px] font-bold uppercase tracking-[2px] text-white/62 sm:left-9 sm:top-8">
          {active.videoMeta}
        </div>
        <div className="absolute bottom-7 left-7 right-7 sm:bottom-9 sm:left-9 sm:right-9">
          <p className="font-sans text-[13px] font-bold uppercase tracking-[2px] text-[#d25845]">
            {active.name}
          </p>
          <h2 className="mt-3 font-sans text-[clamp(44px,8vw,112px)] font-black leading-[0.9] tracking-[-0.06em]">
            {active.videoTitle}
          </h2>
        </div>
      </div>
    </div>
  );
}

function PlatformVideoTile({ platform, active }: { platform: PlatformKey; active: PlatformContent }) {
  return platform === "atlas" ? <AtlasHomeThumbnail /> : <GenericPlatformThumbnail active={active} />;
}

export function TutorialsClient() {
  const { lang } = useLang();
  const searchParams = useSearchParams();
  const copy = COPY[lang];
  const requestedPlatform = searchParams.get("platform");
  const initialPlatform = isPlatform(requestedPlatform) ? requestedPlatform : "atlas";
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformKey | null>(null);
  const platform = selectedPlatform ?? initialPlatform;

  const active: PlatformContent = copy.platforms[platform];
  const signupHref = `/signup?product=qorpera-${platform}`;
  const platformHref = `/${platform}`;

  const platformOptions = useMemo(
    () =>
      (["atlas", "work"] as const).map((key) => ({
        key,
        name: copy.platforms[key].name,
      })),
    [copy.platforms],
  );

  const selectPlatform = (next: PlatformKey) => {
    setSelectedPlatform(next);
    window.history.replaceState(null, "", `/learn/tutorials?platform=${next}`);
  };

  return (
    <div className="w-full pb-24 pt-24 sm:pt-40">
      <header className="mx-auto w-full max-w-[1290px] border-b-[3px] border-[var(--ink)] px-6 pb-12 lg:px-10">
        <FadeIn>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <h1 className="max-w-[760px] font-sans text-[48px] font-black leading-[0.94] tracking-[-0.04em] text-[var(--ink)] sm:text-[68px] lg:text-[86px]">
              <span className="block">Platform</span>
              <span className="block">walkthroughs.</span>
            </h1>
            <div aria-label={copy.switchLabel} className="grid w-full grid-cols-2 border border-[var(--ink)] lg:w-[320px]">
              {platformOptions.map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => selectPlatform(option.key)}
                  className={`h-12 border-r border-[var(--ink)] font-sans text-sm font-bold last:border-r-0 ${
                    platform === option.key
                      ? "bg-[#d25845] text-white"
                      : "bg-transparent text-[var(--ink)] hover:bg-[var(--surface-warm)]"
                  }`}
                >
                  {option.name}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>
      </header>

      <section className="mx-auto w-full max-w-[1548px] border-b border-[var(--border)] px-6 py-10 sm:py-14 lg:px-10">
        <FadeIn>
          <PlatformVideoTile platform={platform} active={active} />
        </FadeIn>
      </section>

      <section className="mx-auto w-full max-w-[1290px] px-6 py-14 lg:px-10">
        <FadeIn>
          <h2 className="max-w-[760px] font-sans text-[clamp(34px,5vw,64px)] font-bold leading-[0.96] tracking-[-0.045em] text-[var(--ink)]">
            {copy.featureHeading}
          </h2>
        </FadeIn>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {active.features.map((item, index) => (
            <FadeIn key={`${platform}-feature-${item.title}`} delay={index * 0.04}>
              <TutorialTile item={item} index={index} />
            </FadeIn>
          ))}
        </div>
      </section>

      <FadeIn delay={0.12}>
        <section className="mx-auto flex w-full max-w-[1290px] flex-col gap-4 border-t border-[var(--border)] px-6 pt-10 font-sans text-sm font-bold sm:flex-row lg:px-10">
          <Link
            href={signupHref}
            className="inline-flex h-12 items-center justify-center bg-[var(--ink)] px-5 text-white no-underline transition hover:bg-[var(--ink-soft)]"
          >
            {active.cta}
          </Link>
          <Link
            href={platformHref}
            className="inline-flex h-12 items-center justify-center border border-[var(--border)] px-5 text-[var(--ink)] no-underline transition hover:border-[var(--ink)]"
          >
            {active.back}
          </Link>
        </section>
      </FadeIn>
    </div>
  );
}
