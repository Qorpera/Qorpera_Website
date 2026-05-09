import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { MarketingCta } from "@/components/marketing-cta";
import { PlatformClient } from "./client";

export const metadata: Metadata = {
  title: "Platform — See Qorpera in practice",
  description:
    "See how Qorpera works from setup to daily use. Videos and walkthroughs of the org chart, situations, the advisor, integrations, and the trust gradient.",
};

export default function PlatformPage() {
  return (
    <>
      <PlatformClient />
      <MarketingCta />
      <MarketingFooter />
    </>
  );
}
