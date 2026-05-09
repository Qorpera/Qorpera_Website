"use client";

import Link from "next/link";
import { useLang } from "@/lib/lang-context";
import { FadeIn } from "@/components/motion-primitives";

const COPY = {
  en: {
    eyebrow: "Infrastructure",
    title: "Data & hosting",
    intro:
      "Qorpera is becoming more than one application. Atlas and Work are product surfaces. Passport is the infrastructure layer: identity, access, hosting boundaries, and data controls for companies that need AI to operate inside real business systems.",
    postureTitle: "Current hosting posture",
    postureIntro:
      "This page is the short version. The binding privacy and sub-processor commitments remain in the privacy policy.",
    posture: [
      ["EU storage", "Structured data is stored in Neon Postgres in Frankfurt, Germany."],
      ["Encryption", "Stored data is encrypted at rest with AES-256-GCM. Network traffic uses TLS 1.2+."],
      ["Limited retention", "AI-Check raw Google content is not retained. Generated reports are retained for 90 days."],
      ["Sub-processors", "Core subprocessors include Neon, Vercel, Anthropic, Resend, and Cloudflare."],
    ],
    passportLabel: "Qorpera Passport",
    passportTitle: "The infrastructure product sits underneath the offerings.",
    passportBody:
      "Passport is the name we are using for the infrastructure platform: the controls that decide where data lives, how access is granted, which integrations can run, and what evidence an AI action must carry before it reaches a human supervisor.",
    passportPoints: [
      "Tenant and customer boundaries for hosted AI work.",
      "Connector authorization, revocation, and audit surfaces.",
      "Data residency and retention controls for regulated customers.",
      "A single policy layer shared by Atlas, Work, and future infrastructure products.",
    ],
    roadmapLabel: "Roadmap",
    roadmapTitle: "The product menu can grow without changing its logic.",
    roadmapBody:
      "Airport and Market can be added later as infrastructure products once their data boundaries and customer promises are specific enough to publish. Until then, Passport and Data & hosting carry the infrastructure story.",
    relatedTitle: "Related policies",
    privacy: "Privacy policy",
    terms: "Terms of service",
  },
  da: {
    eyebrow: "Infrastruktur",
    title: "Data & hosting",
    intro:
      "Qorpera bliver mere end én applikation. Atlas og Work er produktflader. Passport er infrastrukturlaget: identitet, adgang, hostinggrænser og datakontroller for virksomheder, der skal have AI til at operere inde i rigtige forretningssystemer.",
    postureTitle: "Nuværende hosting",
    postureIntro:
      "Denne side er den korte version. De bindende privatlivs- og underdatabehandlerforpligtelser står fortsat i privatlivspolitikken.",
    posture: [
      ["EU-opbevaring", "Strukturerede data opbevares i Neon Postgres i Frankfurt, Tyskland."],
      ["Kryptering", "Lagrede data krypteres i hvile med AES-256-GCM. Netværkstrafik bruger TLS 1.2+."],
      ["Begrænset opbevaring", "Råt Google-indhold fra AI-Check gemmes ikke. Genererede rapporter gemmes i 90 dage."],
      ["Underdatabehandlere", "Centrale underdatabehandlere omfatter Neon, Vercel, Anthropic, Resend og Cloudflare."],
    ],
    passportLabel: "Qorpera Passport",
    passportTitle: "Infrastrukturproduktet ligger under tilbuddene.",
    passportBody:
      "Passport er navnet vi bruger for infrastrukturplatformen: kontrollerne der afgør hvor data bor, hvordan adgang gives, hvilke integrationer der må køre, og hvilken evidens en AI-handling skal bære, før den når en menneskelig supervisor.",
    passportPoints: [
      "Tenant- og kundegrænser for hostet AI-arbejde.",
      "Connector-godkendelse, tilbagekaldelse og auditflader.",
      "Data residency- og opbevaringskontroller for regulerede kunder.",
      "Et samlet policylag delt af Atlas, Work og fremtidige infrastrukturprodukter.",
    ],
    roadmapLabel: "Roadmap",
    roadmapTitle: "Produktmenuen kan vokse uden at skifte logik.",
    roadmapBody:
      "Airport og Market kan tilføjes senere som infrastrukturprodukter, når deres datagrænser og kundeløfter er konkrete nok til at blive publiceret. Indtil da bærer Passport og Data & hosting infrastrukturfortællingen.",
    relatedTitle: "Relaterede politikker",
    privacy: "Privatlivspolitik",
    terms: "Handelsbetingelser",
  },
} as const;

export function DataHostingClient() {
  const { lang } = useLang();
  const copy = COPY[lang];

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-16 lg:px-10">
      <header className="border-b-[3px] border-[var(--ink)] pb-12">
        <FadeIn>
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
            {copy.eyebrow}
          </p>
          <h1 className="mt-4 font-sans text-[clamp(34px,5vw,64px)] font-black leading-[1] tracking-[-0.04em] text-[var(--ink)]">
            {copy.title}
          </h1>
          <p className="mt-6 max-w-3xl font-serif text-[22px] leading-[1.45] text-[var(--ink)]">
            {copy.intro}
          </p>
        </FadeIn>
      </header>

      <section className="grid gap-10 border-b border-[var(--border)] py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeIn>
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
            01
          </p>
          <h2 className="mt-3 font-sans text-3xl font-bold tracking-[-0.03em] text-[var(--ink)]">
            {copy.postureTitle}
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--ink-soft)]">
            {copy.postureIntro}
          </p>
        </FadeIn>
        <div className="grid gap-4 sm:grid-cols-2">
          {copy.posture.map(([title, body], index) => (
            <FadeIn key={title} delay={index * 0.04}>
              <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface-warm)] p-5">
                <h3 className="font-sans text-[15px] font-semibold text-[var(--ink)]">{title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-soft)]">{body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section id="passport" className="grid gap-10 border-b border-[var(--border)] py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeIn>
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
            {copy.passportLabel}
          </p>
          <h2 className="mt-3 font-sans text-3xl font-bold tracking-[-0.03em] text-[var(--ink)]">
            {copy.passportTitle}
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--ink-soft)]">
            {copy.passportBody}
          </p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <div className="rounded-2xl bg-[var(--ink)] p-6 text-white">
            <ul className="space-y-4">
              {copy.passportPoints.map((point) => (
                <li key={point} className="grid grid-cols-[1rem_1fr] gap-3 text-[15px] leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#d25845]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </section>

      <section className="grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeIn>
          <p className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#d25845]">
            {copy.roadmapLabel}
          </p>
          <h2 className="mt-3 font-sans text-3xl font-bold tracking-[-0.03em] text-[var(--ink)]">
            {copy.roadmapTitle}
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--ink-soft)]">
            {copy.roadmapBody}
          </p>
        </FadeIn>
        <FadeIn delay={0.08}>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-warm)] p-6">
            <h3 className="font-sans text-lg font-semibold text-[var(--ink)]">{copy.relatedTitle}</h3>
            <div className="mt-5 flex flex-col gap-3 font-sans text-[15px] sm:flex-row">
              <Link href="/privacy" className="text-[var(--ink)] underline-offset-[4px] hover:underline">
                {copy.privacy}
              </Link>
              <Link href="/terms" className="text-[var(--ink)] underline-offset-[4px] hover:underline">
                {copy.terms}
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
