import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { TermsClient } from "./client";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "Qorpera ApS terms of service — conditions for using our platform and services.",
};

export default function TermsPage() {
  return (
    <>
      <TermsClient />
      <MarketingFooter />
    </>
  );
}
