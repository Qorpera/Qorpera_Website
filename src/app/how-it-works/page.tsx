import type { Metadata } from "next";
import { MarketingPageShell } from "@/components/marketing-page-shell";
import { MarketingCta } from "@/components/marketing-cta";
import { MarketingFooter } from "@/components/marketing-footer";
import { HowItWorksClient } from "./client";

export const metadata: Metadata = {
  title: "Sådan virker det — Fem lag, fra data til handling",
  description:
    "Fra værktøjsforbindelse til autonom handling — se hvordan Qorpera forbinder jeres systemer, opdager situationer og optjener tillid.",
};

export default function HowItWorksPage() {
  return (
    <>
      <MarketingPageShell
        label="Sådan virker det"
        title="Fem lag. Fra data til handling."
        subtitle="Qorpera forbinder jeres værktøjer, bygger ét samlet billede af virksomheden, opdager situationer der kræver handling, og lærer fra hver beslutning."
      >
        <HowItWorksClient />
      </MarketingPageShell>
      <MarketingCta />
      <MarketingFooter />
    </>
  );
}
