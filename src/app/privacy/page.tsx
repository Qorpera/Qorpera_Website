import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { PrivacyClient } from "./client";

export const metadata: Metadata = {
  title: "Privatlivspolitik",
  description: "Qorpera ApS privatlivspolitik — hvordan vi behandler dine data.",
};

export default function PrivacyPage() {
  return (
    <>
      <PrivacyClient />
      <MarketingFooter />
    </>
  );
}
