import type { Metadata } from "next";
import { MarketingPageShell } from "@/components/marketing-page-shell";
import { MarketingFooter } from "@/components/marketing-footer";
import { AboutClient } from "./client";

export const metadata: Metadata = {
  title: "Om os — Hvorfor vi startede Qorpera",
  description:
    "AI er smart nok. Problemet er kontekst. Qorpera eksisterer for at give AI en levende model af din virksomhed — så den endelig kan udføre rigtigt arbejde.",
};

export default function AboutPage() {
  return (
    <>
      <MarketingPageShell
        label="Om os"
        title="Vi mener, at den manglende brik er kontekst."
        subtitle="AI er smart nok til at drive det meste af din drift. Den kender bare ikke din virksomhed. Vi startede Qorpera for at løse det."
      >
        <AboutClient />
      </MarketingPageShell>
      <MarketingFooter />
    </>
  );
}
