import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { TermsClient } from "./client";

export const metadata: Metadata = {
  title: "Handelsbetingelser",
  description: "Qorpera ApS handelsbetingelser — vilkår for brug af vores platform og tjenester.",
};

export default function TermsPage() {
  return (
    <>
      <TermsClient />
      <MarketingFooter />
    </>
  );
}
