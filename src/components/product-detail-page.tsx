"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { FadeIn } from "@/components/motion-primitives";

type ProductKey = "atlas" | "work";

const PRODUCTS = {
  atlas: {
    en: {
      eyebrow: "Offering",
      name: "Atlas",
      title: "Complete tasks with an AI that knows your company",
      intro: "",
      sections: [
        {
          label: "Optimized reasoning",
          title: "AI shaped for real work.",
          body:
            "Atlas is built for execution: drafting, comparing, preparing, following up, and moving operational work forward. It is not a personal assistant; it is AI designed to work inside a company.",
        },
        {
          label: "Company profile",
          title: "Build your private company profile.",
          body:
            "Create a company profile, provide the sources that matter, and give your team a private AI workspace that works with the knowledge tools you choose to connect.",
        },
      ],
      points: [
        "Company profiles built from your own documents, customers, people, and operating context.",
        "Private work environments connected to the knowledge tools your team provides.",
        "AI reasoning optimized for evidence, context, and action rather than generic chat answers.",
      ],
      cta: "Try Atlas",
    },
    da: {
      eyebrow: "Tilbud",
      name: "Atlas",
      title: "Løs opgaver med en AI, der kender din virksomhed",
      intro: "",
      sections: [
        {
          label: "Optimeret tænkning",
          title: "AI formet til rigtigt arbejde.",
          body:
            "Atlas er bygget til eksekvering: udkast, sammenligninger, forberedelse, opfølgning og operationelt arbejde der skal flyttes frem. Det er ikke en personlig assistent; det er AI designet til at arbejde inde i en virksomhed.",
        },
        {
          label: "Virksomhedsprofil",
          title: "Byg jeres private virksomhedsprofil.",
          body:
            "Opret en virksomhedsprofil, tilføj de kilder der betyder noget, og giv teamet et privat AI-arbejdsrum der arbejder med de vidensværktøjer I vælger at forbinde.",
        },
      ],
      points: [
        "Virksomhedsprofiler bygget på jeres egne dokumenter, kunder, mennesker og driftskontekst.",
        "Private arbejdsmiljøer forbundet til de vidensværktøjer teamet stiller til rådighed.",
        "AI-ræsonnement optimeret til evidens, kontekst og handling i stedet for generiske chatsvar.",
      ],
      cta: "Prøv Atlas",
    },
  },
  work: {
    en: {
      eyebrow: "Offering",
      name: "Work",
      title: "Turn business context into supervised execution.",
      intro:
        "Work is the Qorpera surface where AI proposes, drafts, follows up, and completes operational work under human supervision.",
      sections: [
        {
          label: "What it is",
          title: "The action layer for daily operations.",
          body:
            "Work turns detected situations into proposals: what happened, why it matters, what Qorpera thinks should happen next, and the draft or workflow needed to act on it.",
        },
        {
          label: "How it stays controlled",
          title: "Human approval stays in the loop.",
          body:
            "Qorpera can prepare the work, but it carries evidence and uncertainty forward so a human supervisor can approve, edit, or reject the action before it reaches the outside world.",
        },
      ],
      points: [
        "Drafts, follow-ups, operational workflows, and longer work packages.",
        "Evidence and uncertainty attached to each proposed action.",
        "Approval surfaces designed for repeated daily supervision.",
      ],
      cta: "Try Work",
    },
    da: {
      eyebrow: "Tilbud",
      name: "Work",
      title: "Omsæt virksomhedskontekst til superviseret eksekvering.",
      intro:
        "Work er Qorperas flade hvor AI foreslår, skriver udkast, følger op og udfører operationelt arbejde under menneskelig supervision.",
      sections: [
        {
          label: "Hvad det er",
          title: "Handlingslaget til daglig drift.",
          body:
            "Work omsætter opdagede situationer til forslag: hvad der skete, hvorfor det betyder noget, hvad Qorpera mener bør ske nu, og det udkast eller workflow der skal til for at handle.",
        },
        {
          label: "Hvordan det holdes kontrolleret",
          title: "Menneskelig godkendelse bliver i loopet.",
          body:
            "Qorpera kan forberede arbejdet, men tager evidens og usikkerhed med frem, så en menneskelig supervisor kan godkende, rette eller afvise handlingen, før den når omverdenen.",
        },
      ],
      points: [
        "Udkast, opfølgninger, operationelle workflows og længere arbejdspakker.",
        "Evidens og usikkerhed knyttet til hver foreslået handling.",
        "Godkendelsesflader designet til daglig supervision.",
      ],
      cta: "Prøv Work",
    },
  },
} as const;

const ATLAS_MACHINE_COPY = {
  en: {
    kicker: "Company machine",
    title: "AI chat, extended by the company around it.",
    body:
      "Atlas manages the business layer behind regular AI use: customers, people, documents, meetings, decisions, and the operating history that normally sits between tools. The chat still feels familiar, but it answers from inside the company's knowledge.",
    ariaLabel:
      "A visual showing regular AI chat surrounded by Atlas context windows and company knowledge sources.",
    searchLabel: "Search across businesses",
    searchPlaceholder: "Search company",
    searchResultLabel: "Matching company",
    profileNote: "Qorpera Atlas has prepared over 500,000 Danish company profiles.",
    expandedTitle: "AI with context",
    expandedCta: "Try Atlas",
    companies: [
      {
        key: "meridian",
        name: "Novo Techdisk",
        chatTitle: "Novo Techdisk Q4 analysis",
        resultMeta: "Customer workspace - 12 sources connected",
        prompt: "Compare our Q4 results to that of local competitors.",
        reply: "I compared your Q4 results with local competitors and pulled the main differences into a short report.",
        attachmentLabel: "Q4 competitor report.pdf",
        attachmentType: "pdf",
      },
      {
        key: "arcme",
        name: "Logo Land",
        chatTitle: "Logo Land outreach",
        resultMeta: "Account workspace - 9 sources connected",
        prompt: "Help me reach out to potential clients for our new product.",
        reply:
          "Here is a list of 70 Danish companies who might be interested, and how I would reach out.",
        attachmentLabel: "Danish prospects.xlsx",
        attachmentType: "xlsx",
      },
    ],
    windows: [
      { title: "Customers", body: "History, promises, stakeholders." },
      { title: "Documents", body: "Contracts, briefs, proposals." },
      { title: "Events", body: "Public participations and appearances." },
      { title: "People", body: "Roles, owners, handovers." },
      { title: "Operations", body: "Policies, risks, workflows." },
      { title: "Memory", body: "Precedents and company habits." },
    ],
  },
  da: {
    kicker: "Virksomhedsmaskinen",
    title: "AI-chat, udvidet af virksomheden omkring den.",
    body:
      "Atlas styrer forretningslaget bag almindelig AI-brug: kunder, mennesker, dokumenter, møder, beslutninger og den driftshistorik, der normalt ligger mellem værktøjerne. Chatten føles stadig velkendt, men svarer inde fra virksomhedens viden.",
    ariaLabel:
      "En visualisering af almindelig AI-chat omgivet af Atlas-kontekstvinduer og virksomhedens videnskilder.",
    searchLabel: "Søg på tværs af virksomheder",
    searchPlaceholder: "Søg virksomhed",
    searchResultLabel: "Matchende virksomhed",
    profileNote: "Qorpera Atlas har forberedt over 500.000 danske virksomhedsprofiler.",
    expandedTitle: "AI med kontekst",
    expandedCta: "Prøv Atlas",
    companies: [
      {
        key: "meridian",
        name: "Novo Techdisk",
        chatTitle: "Novo Techdisk Q4-analyse",
        resultMeta: "Kundeworkspace - 12 kilder forbundet",
        prompt: "Sammenlign vores Q4-resultater med lokale konkurrenter.",
        reply:
          "Jeg har sammenlignet jeres Q4-resultater med lokale konkurrenter og samlet de vigtigste forskelle i en kort rapport.",
        attachmentLabel: "Q4 konkurrentrapport.pdf",
        attachmentType: "pdf",
      },
      {
        key: "arcme",
        name: "Logo Land",
        chatTitle: "Logo Land prospektering",
        resultMeta: "Kontoworkspace - 9 kilder forbundet",
        prompt: "Hjælp mig med at kontakte potentielle kunder for vores nye produkt.",
        reply:
          "Her er en liste med 70 danske virksomheder, der kunne være interesserede, og hvordan jeg ville kontakte dem.",
        attachmentLabel: "Danske prospects.xlsx",
        attachmentType: "xlsx",
      },
    ],
    windows: [
      { title: "Kunder", body: "Historik, løfter, interessenter." },
      { title: "Dokumenter", body: "Kontrakter, briefs, forslag." },
      { title: "Events", body: "Offentlige deltagelser og optrædener." },
      { title: "Mennesker", body: "Roller, ejere, overdragelser." },
      { title: "Drift", body: "Policy, risici, workflows." },
      { title: "Hukommelse", body: "Fortilfælde og vaner." },
    ],
  },
} as const;

const ATLAS_WINDOW_LAYOUTS = [
  {
    left: "19%",
    top: "31%",
    z: "-24px",
    ry: "18deg",
    rz: "-7deg",
    chaosX: "96px",
    chaosY: "-118px",
    chaosRz: "-58deg",
    whirlX: "224px",
    whirlY: "42px",
    whirlRz: "48deg",
    reverseX: "-116px",
    reverseY: "116px",
    reverseRz: "66deg",
    orbitAngle: "-68deg",
    orbitRadius: "390px",
    orbitY: "-86px",
    orbitFace: "68deg",
    orbitRx: "2deg",
  },
  {
    left: "51%",
    top: "18%",
    z: "34px",
    ry: "-18deg",
    rz: "5deg",
    chaosX: "134px",
    chaosY: "8px",
    chaosRz: "54deg",
    whirlX: "42px",
    whirlY: "224px",
    whirlRz: "132deg",
    reverseX: "-132px",
    reverseY: "-8px",
    reverseRz: "-58deg",
    orbitAngle: "-4deg",
    orbitRadius: "270px",
    orbitY: "-226px",
    orbitFace: "4deg",
    orbitRx: "-2deg",
  },
  {
    left: "79%",
    top: "36%",
    z: "-12px",
    ry: "-28deg",
    rz: "9deg",
    chaosX: "58px",
    chaosY: "128px",
    chaosRz: "72deg",
    whirlX: "-150px",
    whirlY: "170px",
    whirlRz: "148deg",
    reverseX: "-64px",
    reverseY: "-126px",
    reverseRz: "-72deg",
    orbitAngle: "68deg",
    orbitRadius: "390px",
    orbitY: "-74px",
    orbitFace: "-68deg",
    orbitRx: "3deg",
  },
  {
    left: "65%",
    top: "68%",
    z: "18px",
    ry: "-12deg",
    rz: "-5deg",
    chaosX: "-92px",
    chaosY: "96px",
    chaosRz: "64deg",
    whirlX: "-224px",
    whirlY: "-42px",
    whirlRz: "154deg",
    reverseX: "92px",
    reverseY: "-94px",
    reverseRz: "-66deg",
    orbitAngle: "126deg",
    orbitRadius: "365px",
    orbitY: "124px",
    orbitFace: "-126deg",
    orbitRx: "-2deg",
  },
  {
    left: "30%",
    top: "73%",
    z: "-4px",
    ry: "19deg",
    rz: "6deg",
    chaosX: "-118px",
    chaosY: "-72px",
    chaosRz: "-54deg",
    whirlX: "20px",
    whirlY: "-216px",
    whirlRz: "-136deg",
    reverseX: "118px",
    reverseY: "72px",
    reverseRz: "54deg",
    orbitAngle: "-154deg",
    orbitRadius: "335px",
    orbitY: "154px",
    orbitFace: "154deg",
    orbitRx: "-3deg",
  },
  {
    left: "11%",
    top: "53%",
    z: "22px",
    ry: "25deg",
    rz: "-10deg",
    chaosX: "16px",
    chaosY: "-132px",
    chaosRz: "-72deg",
    whirlX: "186px",
    whirlY: "-110px",
    whirlRz: "-148deg",
    reverseX: "-18px",
    reverseY: "132px",
    reverseRz: "72deg",
    orbitAngle: "-112deg",
    orbitRadius: "375px",
    orbitY: "40px",
    orbitFace: "112deg",
    orbitRx: "2deg",
  },
] as const;

const ATLAS_SPACE_PLANE_LAYOUTS = [
  { width: "58px", height: "96px", orbitAngle: "-96deg", orbitRadius: "480px", orbitY: "-168px", orbitFace: "96deg", rx: "0deg", rz: "-8deg", tone: "dark" },
  { width: "172px", height: "88px", orbitAngle: "-36deg", orbitRadius: "450px", orbitY: "-226px", orbitFace: "36deg", rx: "6deg", rz: "-6deg", tone: "light" },
  { width: "170px", height: "114px", orbitAngle: "18deg", orbitRadius: "420px", orbitY: "-238px", orbitFace: "-18deg", rx: "-4deg", rz: "1deg", tone: "light" },
  { width: "156px", height: "86px", orbitAngle: "82deg", orbitRadius: "470px", orbitY: "-174px", orbitFace: "-82deg", rx: "6deg", rz: "8deg", tone: "light" },
  { width: "68px", height: "114px", orbitAngle: "118deg", orbitRadius: "510px", orbitY: "-82px", orbitFace: "-118deg", rx: "-4deg", rz: "10deg", tone: "dark" },
  { width: "92px", height: "72px", orbitAngle: "-128deg", orbitRadius: "440px", orbitY: "-14px", orbitFace: "128deg", rx: "0deg", rz: "2deg", tone: "dark" },
  { width: "132px", height: "82px", orbitAngle: "-42deg", orbitRadius: "318px", orbitY: "2px", orbitFace: "42deg", rx: "7deg", rz: "-2deg", tone: "dark" },
  { width: "118px", height: "76px", orbitAngle: "46deg", orbitRadius: "318px", orbitY: "16px", orbitFace: "-46deg", rx: "-5deg", rz: "5deg", tone: "dark" },
  { width: "82px", height: "130px", orbitAngle: "138deg", orbitRadius: "430px", orbitY: "84px", orbitFace: "-138deg", rx: "4deg", rz: "-14deg", tone: "light" },
  { width: "150px", height: "84px", orbitAngle: "-136deg", orbitRadius: "380px", orbitY: "188px", orbitFace: "136deg", rx: "-6deg", rz: "5deg", tone: "light" },
  { width: "160px", height: "78px", orbitAngle: "-178deg", orbitRadius: "290px", orbitY: "232px", orbitFace: "178deg", rx: "5deg", rz: "-3deg", tone: "dark" },
  { width: "126px", height: "80px", orbitAngle: "154deg", orbitRadius: "398px", orbitY: "174px", orbitFace: "-154deg", rx: "-5deg", rz: "12deg", tone: "dark" },
] as const;

type AtlasCompanyKey = "meridian" | "arcme";

type AtlasTimeline = ReturnType<typeof getAtlasTimeline>;

const ATLAS_LOOP_MS = 22000;
const ATLAS_COMPANY_ORBIT_OFFSETS: Record<AtlasCompanyKey, number> = {
  arcme: 0,
  meridian: 0,
};

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function mix(from: number, to: number, amount: number) {
  return from + (to - from) * amount;
}

function smoothstep(from: number, to: number, value: number) {
  const x = clamp01((value - from) / (to - from));
  return x * x * (3 - 2 * x);
}

function easeOutCubic(value: number) {
  return 1 - (1 - value) ** 3;
}

function segment(progress: number, start: number, end: number) {
  return progress >= start && progress < end ? (progress - start) / (end - start) : null;
}

function getAtlasTimeline(progress: number) {
  const meridianSearch = segment(progress, 0.22, 0.35);
  const meridianWhirl = segment(progress, 0.35, 0.52);
  const arcmeSearch = segment(progress, 0.72, 0.84);
  const arcmeWhirl = segment(progress, 0.84, 1);
  const searchTarget: AtlasCompanyKey | null =
    meridianSearch !== null ? "meridian" : arcmeSearch !== null ? "arcme" : null;
  const searchProgress = meridianSearch ?? arcmeSearch ?? 0;
  const whirl =
    meridianWhirl !== null
      ? { from: "arcme" as const, target: "meridian" as const, progress: meridianWhirl, direction: 1 }
      : arcmeWhirl !== null
        ? { from: "meridian" as const, target: "arcme" as const, progress: arcmeWhirl, direction: 1 }
        : null;

  return {
    progress,
    settledCompany: progress >= 0.52 && progress < 0.84 ? ("meridian" as const) : ("arcme" as const),
    searchProgress,
    searchTarget,
    whirl,
  };
}

function getAtlasIdleTimeline(progress: number): AtlasTimeline {
  return {
    progress,
    settledCompany: "arcme",
    searchProgress: 0,
    searchTarget: null,
    whirl: null,
  };
}

function useAtlasProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const startedAt = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      setProgress(((now - startedAt) % ATLAS_LOOP_MS) / ATLAS_LOOP_MS);
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return progress;
}

function useAtlasExpansion(ref: { current: HTMLDivElement | null }, lockedExpanded = false) {
  const [state, setState] = useState({ progress: 0, extraWidth: 0 });

  useEffect(() => {
    if (lockedExpanded) {
      return;
    }

    const element = ref.current;

    if (!element) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const viewportWidth = document.documentElement.clientWidth;
      setState({ progress: 1, extraWidth: Math.max(0, viewportWidth - element.getBoundingClientRect().width) });
      return;
    }

    let frame = 0;

    const update = () => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const viewportWidth = document.documentElement.clientWidth;
      const start = Math.min(viewportHeight * 0.3, 320);
      const end = 82;
      const rawProgress = (start - rect.top) / (start - end);
      const progress = smoothstep(0, 1, rawProgress);
      const extraWidth = Math.max(0, viewportWidth - rect.width) * progress;

      setState((current) => {
        if (Math.abs(current.progress - progress) < 0.002 && Math.abs(current.extraWidth - extraWidth) < 0.5) {
          return current;
        }

        return { progress, extraWidth };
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
  }, [ref, lockedExpanded]);

  return lockedExpanded ? { progress: 1, extraWidth: 0 } : state;
}

function getCompanyName(
  companies: readonly { key: AtlasCompanyKey; name: string }[],
  key: AtlasCompanyKey,
) {
  return companies.find((company) => company.key === key)?.name ?? "";
}

function getAtlasSearchState(timeline: AtlasTimeline, targetName: string) {
  if (!timeline.searchTarget) {
    return {
      query: "",
      dropdownOpacity: 0,
      inputPulse: 0,
      resultPulse: 0,
      cursorOpacity: 0,
      cursorLeft: "70%",
      cursorTop: "56%",
      cursorScale: 0.92,
    };
  }

  const progress = timeline.searchProgress;
  const typed = smoothstep(0.28, 0.68, progress);
  const queryLength = Math.floor(typed * targetName.length);
  const dropdownOpacity = queryLength > 1 ? smoothstep(0.42, 0.52, progress) * (1 - smoothstep(0.9, 1, progress)) : 0;
  const inputPulse = Math.max(0, 1 - Math.abs(progress - 0.22) / 0.08);
  const resultPulse = Math.max(0, 1 - Math.abs(progress - 0.86) / 0.08);
  const cursorToInput = smoothstep(0, 0.24, progress);
  const cursorToResult = smoothstep(0.72, 0.9, progress);
  const viewportWidth =
    typeof document === "undefined" ? 1440 : document.documentElement.clientWidth;
  const searchXPx = Math.min(348, Math.max(300, viewportWidth * 0.054 + 260));
  const searchX = (searchXPx / viewportWidth) * 100;
  const cursorLeft = mix(mix(70, searchX, cursorToInput), searchX, cursorToResult);
  const cursorTop = mix(mix(56, 8, cursorToInput), 12.5, cursorToResult);

  return {
    query: targetName.slice(0, queryLength),
    dropdownOpacity,
    inputPulse,
    resultPulse,
    cursorOpacity: smoothstep(0.02, 0.12, progress) * (1 - smoothstep(0.94, 1, progress)),
    cursorLeft: `${cursorLeft}%`,
    cursorTop: `${cursorTop}%`,
    cursorScale: inputPulse > 0.45 || resultPulse > 0.45 ? 0.84 : 1,
  };
}

function atlasOrbitTransform({
  angle,
  radius,
  y,
  face,
  rx,
  rz,
  lift,
  scale,
  depthBoost = 0,
}: {
  angle: number;
  radius: number;
  y: number;
  face: number;
  rx: number;
  rz: number;
  lift: number;
  scale: number;
  depthBoost?: number;
}) {
  return [
    `translate(-50%, calc(-50% + ${lift}px))`,
    `rotateY(${angle}deg)`,
    `translateZ(${radius}px)`,
    `translateY(${y}px)`,
    depthBoost ? `translateZ(${depthBoost}px)` : "",
    `rotateY(${face}deg)`,
    `rotateX(${rx}deg)`,
    `rotateZ(${rz}deg)`,
    `scale(${scale})`,
  ].join(" ");
}

function atlasBlurFilter(blur: number) {
  return blur > 0.001 ? `blur(${blur}px)` : undefined;
}

function atlasCardMotion(
  layout: {
    orbitAngle: string;
    orbitRadius: string;
    orbitY: string;
    orbitFace: string;
    orbitRx?: string;
    rx?: string;
    rz?: string;
  },
  index: number,
  timeline: AtlasTimeline,
  kind: "window" | "plane",
  radiusScale = 1,
  homepageTopCardYOffset = 0,
  homepageLeftOrbitRadiusInset = 0,
) {
  const baseAngle = Number.parseFloat(layout.orbitAngle);
  const radiusNudge = kind === "window" ? 24 : 30;
  const leftOrbitRadiusInset = baseAngle < -50 && baseAngle > -150 ? homepageLeftOrbitRadiusInset : 0;
  const baseRadius = (Number.parseFloat(layout.orbitRadius) + radiusNudge) * radiusScale - leftOrbitRadiusInset;
  const rawBaseY = Number.parseFloat(layout.orbitY);
  const topCardYOffset = rawBaseY <= -150 ? homepageTopCardYOffset : 0;
  const baseY = rawBaseY + topCardYOffset;
  const baseFace = Number.parseFloat(layout.orbitFace);
  const baseRx = Number.parseFloat(layout.orbitRx ?? layout.rx ?? "0");
  const baseRz = Number.parseFloat(layout.rz ?? "0");
  const lift = kind === "window" ? -7 : -6;
  const settledOffset = ATLAS_COMPANY_ORBIT_OFFSETS[timeline.settledCompany];
  const idlePhase = timeline.progress * Math.PI * 2 + index * 1.7;
  const idleDepthPhase = timeline.progress * Math.PI * 2 + index * 0.91;
  const idle = Math.sin(idlePhase) * (kind === "window" ? 7 : 9);
  const idleRadius = Math.cos(idleDepthPhase) * (kind === "window" ? 10 : 16) * radiusScale;
  const idleY = Math.sin(idleDepthPhase + 0.8) * (kind === "window" ? 8 : 12);
  const idleRx = Math.sin(idlePhase + 0.6) * (kind === "window" ? 2.4 : 3.4);
  const idleRz = Math.cos(idleDepthPhase + 1.1) * (kind === "window" ? 2 : 3.6);

  if (!timeline.whirl) {
    const offset = settledOffset + idle;
    return {
      angle: baseAngle + offset,
      radius: baseRadius + idleRadius,
      y: baseY + idleY,
      face: baseFace - offset,
      rx: baseRx + idleRx,
      rz: baseRz + idleRz,
      lift,
      scale: 1,
      opacity: kind === "window" ? 1 : 0.58,
      blur: 0,
    };
  }

  const motion = timeline.whirl;
  const progress = motion.progress;
  const eased = easeOutCubic(progress);
  const settledProgress = smoothstep(0, 1, progress);
  const intensity = smoothstep(0.03, 0.34, progress) * (1 - smoothstep(0.62, 0.84, progress));
  const fromOffset = ATLAS_COMPANY_ORBIT_OFFSETS[motion.from];
  const toOffset = ATLAS_COMPANY_ORBIT_OFFSETS[motion.target];
  const phase = index * 0.83;
  const turn = motion.direction * 720 * eased;
  const offset =
    mix(fromOffset, toOffset, settledProgress) +
    turn +
    idle * (1 - intensity) +
    Math.sin(phase + progress * Math.PI * 2) * 14 * intensity;
  const radius = mix(baseRadius + idleRadius, baseRadius * 0.55 + (index % 3) * 22, intensity);
  const y =
    (baseY + idleY) * (1 - intensity * 0.42) + Math.sin(phase + progress * Math.PI * 3) * 78 * intensity;
  const rx =
    baseRx + idleRx * (1 - intensity) + Math.sin(phase + progress * Math.PI * 2.2) * (kind === "window" ? 15 : 24) * intensity;
  const rz =
    baseRz + idleRz * (1 - intensity) + Math.cos(phase + progress * Math.PI * 2.6) * (kind === "window" ? 13 : 28) * intensity;

  return {
    angle: baseAngle + offset,
    radius,
    y,
    face: baseFace - offset + Math.sin(phase + progress * Math.PI * 2) * 10 * intensity,
    rx,
    rz,
    lift,
    scale: 1 - intensity * (kind === "window" ? 0.08 : 0.05),
    opacity: kind === "window" ? mix(1, 0.88, intensity) : mix(0.58, 0.42, intensity),
    blur: kind === "window" ? intensity * 0.25 : intensity * 0.45,
  };
}

function atlasWindowStyle(
  layout: (typeof ATLAS_WINDOW_LAYOUTS)[number],
  index: number,
  timeline: AtlasTimeline,
  radiusScale = 1,
  homepageTopCardYOffset = 0,
  homepageLeftOrbitRadiusInset = 0,
): CSSProperties {
  const motion = atlasCardMotion(
    layout,
    index,
    timeline,
    "window",
    radiusScale,
    homepageTopCardYOffset,
    homepageLeftOrbitRadiusInset,
  );
  const depthBoost = index === 5 ? 120 : 0;
  const contentOpacity = timeline.whirl
    ? Math.max(1 - smoothstep(0, 0.08, timeline.whirl.progress), smoothstep(0.82, 0.92, timeline.whirl.progress))
    : 1;

  return {
    "--atlas-window-content-opacity": contentOpacity,
    opacity: motion.opacity,
    filter: atlasBlurFilter(motion.blur),
    transform: atlasOrbitTransform({ ...motion, depthBoost }),
  } as CSSProperties;
}

function atlasSpacePlaneStyle(
  layout: (typeof ATLAS_SPACE_PLANE_LAYOUTS)[number],
  index: number,
  timeline: AtlasTimeline,
  radiusScale = 1,
  homepageTopCardYOffset = 0,
  homepageLeftOrbitRadiusInset = 0,
): CSSProperties {
  const motion = atlasCardMotion(
    layout,
    index,
    timeline,
    "plane",
    radiusScale,
    homepageTopCardYOffset,
    homepageLeftOrbitRadiusInset,
  );
  return {
    width: layout.width,
    height: layout.height,
    opacity: motion.opacity,
    filter: atlasBlurFilter(motion.blur),
    transform: atlasOrbitTransform(motion),
  } as CSSProperties;
}

function atlasChatStyle(company: AtlasCompanyKey, timeline: AtlasTimeline): CSSProperties {
  if (!timeline.whirl) {
    const visible = timeline.settledCompany === company ? 1 : 0;
    return {
      opacity: visible,
      filter: `blur(${(1 - visible) * 1.2}px)`,
      transform: `translate(-50%, -50%) scale(${mix(0.98, 1, visible)})`,
    };
  }

  const { from, target, progress } = timeline.whirl;
  const fromOpacity = company === from ? 1 - smoothstep(0.02, 0.18, progress) : 0;
  const targetOpacity = company === target ? smoothstep(0.68, 0.84, progress) : 0;
  const opacity = Math.max(fromOpacity, targetOpacity);

  return {
    opacity,
    filter: `blur(${(1 - opacity) * 1.2}px)`,
    transform: `translate(-50%, -50%) scale(${mix(0.98, 1, opacity)})`,
  };
}

function AtlasContextMachineSection({
  hero = false,
  lang,
  disableEntryAnimation = false,
  idleCompanyMotion = false,
  homepageHiddenPlaneIndexes = [],
  lockedExpanded = false,
  homepageOrbitRadiusScale = 1,
  homepageTopCardYOffset = 0,
  homepageLeftOrbitRadiusInset = 0,
  pageVisual = false,
  showExpandedCta = true,
  showChatCards = true,
  showHomepageProfileCard = false,
  strippedModel = false,
}: {
  disableEntryAnimation?: boolean;
  hero?: boolean;
  homepageHiddenPlaneIndexes?: number[];
  homepageLeftOrbitRadiusInset?: number;
  homepageOrbitRadiusScale?: number;
  homepageTopCardYOffset?: number;
  idleCompanyMotion?: boolean;
  lang: keyof typeof ATLAS_MACHINE_COPY;
  lockedExpanded?: boolean;
  pageVisual?: boolean;
  showChatCards?: boolean;
  showExpandedCta?: boolean;
  showHomepageProfileCard?: boolean;
  strippedModel?: boolean;
}) {
  const copy = ATLAS_MACHINE_COPY[lang];
  const expansionRef = useRef<HTMLDivElement>(null);
  const progress = useAtlasProgress();
  const expansion = useAtlasExpansion(expansionRef, lockedExpanded || hero || pageVisual);
  const timeline = idleCompanyMotion ? getAtlasIdleTimeline(progress) : getAtlasTimeline(progress);
  const searchTargetName = timeline.searchTarget ? getCompanyName(copy.companies, timeline.searchTarget) : "";
  const searchState = getAtlasSearchState(timeline, searchTargetName);
  const searchTarget = timeline.searchTarget
    ? copy.companies.find((company) => company.key === timeline.searchTarget)
    : null;
  const expansionStyle = {
    "--atlas-border-alpha": mix(0.12, 0.04, expansion.progress),
    "--atlas-extra-width": `${expansion.extraWidth}px`,
    "--atlas-extra-margin": `${expansion.extraWidth / -2}px`,
    "--atlas-radius": `${mix(12, 0, expansion.progress)}px`,
    "--atlas-stage-add": `${mix(0, 180, expansion.progress)}px`,
  } as CSSProperties;
  const expandedCtaOpacity = smoothstep(0.58, 0.86, expansion.progress);
  const expandedCtaInteractive = expandedCtaOpacity > 0.7;
  const shouldShowSearch = !strippedModel;
  const shouldShowCursor = !strippedModel;
  const shouldShowOrbitWindows = !strippedModel || pageVisual;
  const shouldShowProfileNote = !strippedModel;
  const shouldShowVisualBrand = !strippedModel;
  const shouldShowChatCards = showChatCards && !strippedModel;
  const shouldShowExpandedCta = showExpandedCta && !strippedModel;
  const shouldShowHomepageProfileCard = showHomepageProfileCard && (!strippedModel || pageVisual);

  return (
    <section
      className={
        pageVisual
          ? "atlas-machine-section atlas-machine-section-page-visual"
          : hero
          ? "atlas-machine-section atlas-machine-section-hero"
          : "border-b border-[var(--border)] py-10 lg:min-h-[calc(100vh-64px)] lg:py-12"
      }
    >
      <div
        className={`atlas-machine-scroll-shell ${hero ? "atlas-machine-scroll-shell-hero" : ""} ${pageVisual ? "atlas-machine-scroll-shell-page-visual" : ""}`}
        ref={expansionRef}
      >
        <div className="atlas-machine-sticky">
          <FadeIn
            className={disableEntryAnimation ? "atlas-machine-fade-static" : undefined}
            delay={0.08}
          >
            <figure
              className={`atlas-machine-visual ${strippedModel ? "atlas-machine-visual-stripped" : ""}`}
              aria-label={copy.ariaLabel}
              style={expansionStyle}
            >
              <div className="atlas-machine-stage" aria-hidden="true">
                <div className="atlas-machine-ring atlas-machine-ring-outer" />
                <div className="atlas-machine-ring atlas-machine-ring-inner" />
                {shouldShowVisualBrand ? <div className="atlas-visual-brand">Qorpera Atlas</div> : null}

                {shouldShowSearch ? (
                  <div className="atlas-search-panel">
                    <span>{copy.searchLabel}</span>
                    <div
                      className="atlas-search-input"
                      style={{ "--atlas-search-pulse": searchState.inputPulse } as CSSProperties}
                    >
                      <i />
                      <span
                        className="atlas-search-placeholder"
                        style={{ opacity: searchState.query ? 0 : 1 }}
                      >
                        {copy.searchPlaceholder}
                      </span>
                      <b className="atlas-search-query" style={{ opacity: searchState.query ? 1 : 0 }}>
                        {searchState.query}
                      </b>
                    </div>
                    <div
                      className="atlas-search-dropdown"
                      style={{
                        opacity: searchState.dropdownOpacity,
                        transform: `translateY(${mix(-6, 0, searchState.dropdownOpacity)}px)`,
                        visibility: searchState.dropdownOpacity > 0.02 ? "visible" : "hidden",
                      }}
                    >
                      {searchTarget ? (
                        <div
                          className="atlas-search-result"
                          data-company={searchTarget.key}
                          style={{
                            "--atlas-result-pulse": searchState.resultPulse,
                          } as CSSProperties}
                        >
                          <span>{copy.searchResultLabel}</span>
                          <strong>{searchTarget.name}</strong>
                          <p>{searchTarget.resultMeta}</p>
                        </div>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                <div className="atlas-window-orbit">
                  {ATLAS_SPACE_PLANE_LAYOUTS.map((plane, index) => (
                    homepageHiddenPlaneIndexes.includes(index) ? null : (
                      <div
                        className={`atlas-space-plane ${plane.tone === "dark" ? "atlas-space-plane-dark" : ""}`}
                        data-atlas-plane={index}
                        key={`${plane.orbitAngle}-${plane.orbitY}`}
                        style={atlasSpacePlaneStyle(
                          plane,
                          index,
                          timeline,
                          homepageOrbitRadiusScale,
                          homepageTopCardYOffset,
                          homepageLeftOrbitRadiusInset,
                        )}
                      />
                    )
                  ))}

                  {shouldShowOrbitWindows
                    ? copy.windows.map((window, index) => (
                      <div
                        className="atlas-orbit-window"
                        data-atlas-window={index}
                        key={window.title}
                        style={atlasWindowStyle(
                          ATLAS_WINDOW_LAYOUTS[index],
                          index,
                          timeline,
                          homepageOrbitRadiusScale,
                          homepageTopCardYOffset,
                          homepageLeftOrbitRadiusInset,
                        )}
                      >
                        <div className="atlas-window-bar">
                          <span />
                          <span />
                          <span />
                        </div>
                        <strong>{window.title}</strong>
                        <p>{window.body}</p>
                      </div>
                    ))
                    : null}
                </div>

                {shouldShowHomepageProfileCard ? (
                  <div className="atlas-homepage-profile-card">
                    <strong>Context Profile</strong>
                  </div>
                ) : null}

                {shouldShowProfileNote ? (
                  <div className="atlas-profile-note">
                    <span>{copy.profileNote}</span>
                  </div>
                ) : null}

                {shouldShowChatCards
                  ? copy.companies.map((company) => (
                    <div
                      className="atlas-chat-card"
                      data-company={company.key}
                      key={company.key}
                      style={atlasChatStyle(company.key, timeline)}
                    >
                      <div className="atlas-chat-top">
                        <span>
                          {company.chatTitle}
                        </span>
                      </div>
                      <div className="atlas-chat-thread">
                        <p className="atlas-chat-bubble atlas-chat-bubble-user">{company.prompt}</p>
                        <div className="atlas-chat-bubble atlas-chat-bubble-ai">
                          <p className="atlas-chat-response-full">{company.reply}</p>
                          <p className="atlas-chat-response-phone">
                            Done:
                          </p>
                          <span className="atlas-chat-attachment" data-attachment-type={company.attachmentType}>
                            <i aria-hidden="true" />
                            <b>{company.attachmentLabel}</b>
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                  : null}

                {shouldShowCursor ? (
                  <div
                    className="atlas-cursor"
                    style={{
                      left: searchState.cursorLeft,
                      opacity: searchState.cursorOpacity,
                      top: searchState.cursorTop,
                      transform: `translate(-50%, -50%) rotate(-8deg) scale(${searchState.cursorScale})`,
                    }}
                  />
                ) : null}
              </div>
              {shouldShowExpandedCta ? (
                <figcaption
                  aria-hidden={!expandedCtaInteractive}
                  className="atlas-expanded-cta"
                  style={{
                    opacity: expandedCtaOpacity,
                    pointerEvents: expandedCtaInteractive ? "auto" : "none",
                    transform: `translateY(${mix(18, 0, expandedCtaOpacity)}px)`,
                  }}
                >
                  <h3>{copy.expandedTitle}</h3>
                  <Link href="/signup?product=qorpera-atlas" tabIndex={expandedCtaInteractive ? 0 : -1}>
                    {copy.expandedCta}
                  </Link>
                </figcaption>
              ) : null}
            </figure>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export function AtlasHomepageVisual({ lang }: { lang: keyof typeof ATLAS_MACHINE_COPY }) {
  return (
    <div className="homepage-atlas-visual" aria-hidden="true">
      <AtlasContextMachineSection
        hero
        disableEntryAnimation
        homepageHiddenPlaneIndexes={[3, 4, 5, 6]}
        homepageLeftOrbitRadiusInset={100}
        homepageOrbitRadiusScale={0.76}
        homepageTopCardYOffset={80}
        idleCompanyMotion
        lang={lang}
        lockedExpanded
        showChatCards={false}
        showExpandedCta={false}
        showHomepageProfileCard
      />
    </div>
  );
}

function AtlasPageHero({ lang }: { lang: keyof typeof ATLAS_MACHINE_COPY }) {
  return (
    <section aria-labelledby="atlas-page-title" className="atlas-page-hero">
      <div className="atlas-page-hero-panel">
        <div className="atlas-page-hero-copy">
          <h1 id="atlas-page-title">
            <span>Qorpera</span>
            {" "}
            <span>Atlas</span>
          </h1>
          <p>Connect your data, and supercharge your work with AI</p>
          <Link href="/signup?product=qorpera-atlas">Try Atlas</Link>
        </div>
        <div className="atlas-page-hero-art">
          <AtlasPageVisual lang={lang} />
        </div>
      </div>
    </section>
  );
}

function AtlasPageVisual({ lang }: { lang: keyof typeof ATLAS_MACHINE_COPY }) {
  return (
    <div className="atlas-page-visual" aria-hidden="true">
      <AtlasContextMachineSection
        disableEntryAnimation
        homepageLeftOrbitRadiusInset={120}
        homepageOrbitRadiusScale={0.89}
        homepageTopCardYOffset={88}
        idleCompanyMotion
        lang={lang}
        pageVisual
        showChatCards={false}
        showExpandedCta={false}
        showHomepageProfileCard
        strippedModel
      />
    </div>
  );
}

export function ProductDetailPage({ product }: { product: ProductKey }) {
  const { lang } = useLang();
  const copy = PRODUCTS[product][lang];
  const isAtlas = product === "atlas";

  return (
    <div className={isAtlas ? "w-full" : "mx-auto w-full max-w-[1290px] px-6 pb-24 pt-28 sm:pt-32 lg:px-10"}>
      {isAtlas ? (
        <AtlasPageHero lang={lang} />
      ) : (
        <header className="pb-12">
          <FadeIn>
            <h2 className="max-w-[650px] font-sans text-[clamp(28px,4vw,46px)] font-bold leading-[1.05] tracking-[-0.04em] text-[var(--ink)]">
              {copy.title}
            </h2>
            {copy.intro ? (
              <p className="mt-5 max-w-2xl font-serif text-[22px] leading-[1.45] text-[var(--ink)]">
                {copy.intro}
              </p>
            ) : null}
          </FadeIn>
        </header>
      )}

      <div id={isAtlas ? "atlas-details" : undefined} className={isAtlas ? "product-page-lower-band atlas-page-lower-band" : ""}>
        <div className={isAtlas ? "product-page-lower-inner" : ""}>
        <section
          className={
            isAtlas
              ? "product-page-detail-grid atlas-page-detail-grid"
              : "grid gap-10 border-b border-[var(--border)] py-16 lg:grid-cols-2"
          }
        >
          {copy.sections.map((section, index) => (
            <FadeIn key={section.label} delay={index * 0.06}>
              <div
                className={
                  isAtlas
                    ? "flex min-h-[390px] h-full flex-col border border-[rgba(15,17,23,0.18)] bg-[var(--surface-warm)] p-8 sm:p-10"
                    : ""
                }
              >
                {!isAtlas ? (
                  <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
                    {section.label}
                  </p>
                ) : null}
                <h3
                  className={
                    isAtlas
                      ? "max-w-[552px] font-sans text-[clamp(26px,4.2vw,56px)] font-bold leading-[0.98] tracking-[-0.04em] text-[var(--ink)]"
                      : "mt-3 font-sans text-3xl font-bold tracking-[-0.03em] text-[var(--ink)]"
                  }
                >
                  {section.title}
                </h3>
                <p
                  className={
                    isAtlas
                      ? "mt-7 max-w-[624px] text-[17px] leading-relaxed text-[var(--ink-soft)]"
                      : "mt-4 text-[15px] leading-relaxed text-[var(--ink-soft)]"
                  }
                >
                  {section.body}
                </p>
              </div>
            </FadeIn>
          ))}
        </section>

        {isAtlas ? (
          <section className="product-page-cta-section atlas-page-cta-section">
            <FadeIn delay={0.08}>
              <Link
                href="/learn/tutorials?platform=atlas"
                className="group grid min-h-[320px] items-end border border-[rgba(15,17,23,0.2)] bg-[var(--ink)] p-8 text-white no-underline transition hover:bg-[var(--ink-soft)] sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center"
              >
                <div>
                  <h3 className="max-w-[720px] font-sans text-[clamp(34px,5vw,72px)] font-bold leading-[0.96] tracking-[-0.04em]">
                    {lang === "da" ? "Se hvordan det virker." : "See how it works."}
                  </h3>
                  <p className="mt-6 max-w-[620px] text-[17px] leading-relaxed text-white/72">
                    {lang === "da"
                      ? "Gå gennem Atlas-tutorials: start fra en forberedt dansk virksomhedsprofil, tilføj jeres viden, og se hvordan Qorpera omsætter den til arbejde."
                      : "Walk through Atlas tutorials: start from a prepared Danish company profile, add your knowledge, and see how Qorpera turns it into work."}
                  </p>
                </div>
                <span className="mt-8 inline-flex h-12 items-center justify-center border border-white/36 px-5 font-sans text-sm font-bold text-white transition group-hover:bg-white group-hover:text-[var(--ink)] lg:mt-0">
                  {lang === "da" ? "Åbn tutorials" : "Open tutorials"} →
                </span>
              </Link>
            </FadeIn>
          </section>
        ) : null}

        {!isAtlas ? (
          <section className="grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr]">
            <FadeIn>
              <div className="rounded-2xl bg-[var(--ink)] p-6 text-white">
                <ul className="space-y-4">
                  {copy.points.map((point) => (
                    <li key={point} className="grid grid-cols-[1rem_1fr] gap-3 text-[15px] leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#d25845]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.08}>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-warm)] p-6">
                <h3 className="font-sans text-lg font-semibold text-[var(--ink)]">
                  {lang === "da" ? "Næste skridt" : "Next step"}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-soft)]">
                  {lang === "da"
                    ? "Qorpera er stadig i privat beta. Start med en kort introduktion, så finder vi ud af hvilken flade der passer bedst."
                    : "Qorpera is still in private beta. Start with a short introduction, and we will work out which surface fits best."}
                </p>
                <Link
                  href={`/signup?product=qorpera-${product}`}
                  className="mt-5 inline-block rounded-lg bg-[var(--ink)] px-5 py-2.5 font-sans text-sm font-semibold text-white no-underline transition hover:bg-[var(--ink-soft)]"
                >
                  {copy.cta}
                </Link>
              </div>
            </FadeIn>
          </section>
        ) : null}
        </div>
      </div>
    </div>
  );
}
