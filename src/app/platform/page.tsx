import type { Metadata } from "next";
import { MarketingPageShell } from "@/components/marketing-page-shell";
import { MarketingFooter } from "@/components/marketing-footer";
import { PlatformClient } from "./client";

export const metadata: Metadata = {
  title: "Platformen — Hvad du f\u00e5r med Qorpera",
  description:
    "En gennemgang af alle sider i Qorpera-applikationen — r\u00e5dgiveren, kortet, situationer, forslag, agenter, integrationer og mere.",
};

export default function PlatformPage() {
  return (
    <>
      <MarketingPageShell
        label="Platformen"
        title="Hvad du f\u00e5r med Qorpera."
        subtitle="En gennemgang af applikationen — hver side, hvad den g\u00f8r, og hvordan du bruger den."
      >
        <PlatformClient />
      </MarketingPageShell>
      <MarketingFooter />
    </>
  );
}
