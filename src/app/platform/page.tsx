import type { Metadata } from "next";
import { MarketingPageShell } from "@/components/marketing-page-shell";
import { MarketingFooter } from "@/components/marketing-footer";
import { PlatformClient } from "./client";

export const metadata: Metadata = {
  title: "Platformen — Alt hvad I får med Qorpera",
  description:
    "Alt hvad I får med Qorpera — og hvordan det virker i praksis. Overblik, situationer, rådgiver, godkendelser, integrationer og mere.",
};

export default function PlatformPage() {
  return (
    <>
      <MarketingPageShell
        label="Platformen"
        title="Alt hvad I får med Qorpera."
        subtitle="Alt hvad I får med Qorpera — og hvordan det virker i praksis."
      >
        <PlatformClient />
      </MarketingPageShell>
      <MarketingFooter />
    </>
  );
}
