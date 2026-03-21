import type { Metadata } from "next";
import { MarketingPageShell } from "@/components/marketing-page-shell";
import { MarketingFooter } from "@/components/marketing-footer";
import { AboutClient } from "./client";

export const metadata: Metadata = {
  title: "Om os — Derfor byggede vi Qorpera",
  description:
    "AI kan allerede det meste. Den kender bare ikke din virksomhed. Qorpera forbinder dine værktøjer, opbygger kontekst og fanger de ting, du ellers overser.",
};

export default function AboutPage() {
  return (
    <>
      <MarketingPageShell
        label="Om os"
        title="AI er klar. Din virksomhed mangler bare at blive forbundet."
        subtitle="Teknologien kan allerede det meste. Problemet er, at den ikke kender dine kunder, dine processer eller dine prioriteter. Det byggede vi Qorpera til at løse."
      >
        <AboutClient />
      </MarketingPageShell>
      <MarketingFooter />
    </>
  );
}
