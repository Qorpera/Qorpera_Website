import type { Metadata } from "next";
import { MarketingCta } from "@/components/marketing-cta";
import { MarketingFooter } from "@/components/marketing-footer";
import { HowItWorksClient } from "./client";

export const metadata: Metadata = {
  title: "How It Works — Five Layers, One Intelligence",
  description:
    "From real-time event ingestion through knowledge graph construction, situation detection, contextual reasoning, and continuous learning — the architecture behind Qorpera.",
};

export default function HowItWorksPage() {
  return (
    <>
      {/* Server-rendered summary for SEO / no-JS */}
      <section className="mx-auto max-w-[900px] px-6 pt-24 pb-8">
        <h1 className="mb-4 font-sans text-[clamp(32px,5vw,52px)] font-bold tracking-[-1px] text-[var(--ink)]">
          Fem lag. Én intelligens.
        </h1>
        <p className="max-w-[640px] text-lg leading-relaxed text-[var(--ink-soft)]">
          Fra dataindsamling til autonom handling — arkitekturen bag Qorpera.
        </p>
      </section>

      <noscript>
        <section className="mx-auto max-w-[900px] px-6 pb-16">
          <div className="space-y-8">
            <div className="rounded-xl border border-[var(--border)] p-6">
              <h2 className="font-sans text-xl font-semibold text-[var(--ink)]">01 — Forbind</h2>
              <p className="mt-2 text-[15px] text-[var(--ink-soft)]">
                Log ind med dine eksisterende værktøjer. Hver e-mail, handel, besked og betaling strømmer ind i én datastrøm.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] p-6">
              <h2 className="font-sans text-xl font-semibold text-[var(--ink)]">02 — Forstå</h2>
              <p className="mt-2 text-[15px] text-[var(--ink-soft)]">
                Den samme kunde, leverandør eller projekt spredt over værktøjer samles automatisk til ét overblik via en videngraf.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] p-6">
              <h2 className="font-sans text-xl font-semibold text-[var(--ink)]">03 — Opdag</h2>
              <p className="mt-2 text-[15px] text-[var(--ink-soft)]">
                AI&apos;en spotter mønstre på tværs af jeres værktøjer, der kræver opmærksomhed — før de bliver til problemer.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] p-6">
              <h2 className="font-sans text-xl font-semibold text-[var(--ink)]">04 — Foreslå</h2>
              <p className="mt-2 text-[15px] text-[var(--ink-soft)]">
                For hver situation anbefaler AI&apos;en en specifik handling. Du godkender, redigerer eller afviser — hver respons lærer systemet.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] p-6">
              <h2 className="font-sans text-xl font-semibold text-[var(--ink)]">05 — Lær</h2>
              <p className="mt-2 text-[15px] text-[var(--ink-soft)]">
                Hver beslutning du træffer, lærer systemet. Over tid optjener det autonomi til at håndtere rutineopgaver selv.
              </p>
            </div>
          </div>
        </section>
      </noscript>

      <HowItWorksClient />
      <MarketingCta />
      <MarketingFooter />
    </>
  );
}
