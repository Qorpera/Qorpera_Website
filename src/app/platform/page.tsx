import type { Metadata } from "next";
import { MarketingPageShell } from "@/components/marketing-page-shell";
import { MarketingFooter } from "@/components/marketing-footer";
import { PlatformClient } from "./client";

export const metadata: Metadata = {
  title: "Platformen — Alt hvad I f\u00e5r med Qorpera",
  description:
    "Alt hvad I f\u00e5r med Qorpera — og hvordan det virker i praksis. Overblik, situationer, r\u00e5dgiver, godkendelser, integrationer og mere.",
};

export default function PlatformPage() {
  return (
    <>
      <MarketingPageShell
        label="Platformen"
        title="Alt hvad I f\u00e5r med Qorpera."
        subtitle="Alt hvad I f\u00e5r med Qorpera — og hvordan det virker i praksis."
      >
        <PlatformClient />
      </MarketingPageShell>
      <MarketingFooter />
    </>
  );
}
