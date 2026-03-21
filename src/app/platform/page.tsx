import type { Metadata } from "next";
import { MarketingPageShell } from "@/components/marketing-page-shell";
import { MarketingFooter } from "@/components/marketing-footer";
import { MarketingCta } from "@/components/marketing-cta";
import { PlatformClient } from "./client";

export const metadata: Metadata = {
  title: "Platformen — Se Qorpera i praksis",
  description:
    "Se hvordan Qorpera fungerer fra opsætning til daglig brug. Videoer og gennemgange af organisationskortet, situationer, rådgiveren, integrationer og tillidsgradienten.",
};

export default function PlatformPage() {
  return (
    <>
      <MarketingPageShell
        label="Platformen"
        title="Se Qorpera i praksis."
        subtitle="Fra opsætning til daglig brug — trin for trin gennem platformens sider og funktioner."
      >
        <PlatformClient />
      </MarketingPageShell>
      <MarketingCta />
      <MarketingFooter />
    </>
  );
}
