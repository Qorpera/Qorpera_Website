import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { PrivacyClient } from "./client";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "Qorpera ApS privacy policy — how we handle your data.",
};

export default function PrivacyPage() {
  return (
    <>
      <PrivacyClient />
      <MarketingFooter />
    </>
  );
}
