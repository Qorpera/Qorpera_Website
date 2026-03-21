import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { SignupClient } from "./client";

export const metadata: Metadata = {
  title: "Opret virksomhed — Qorpera",
  description:
    "Registrer jeres virksomhed med CVR-nummer og kom i gang med Qorpera.",
};

export default function SignupPage() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-lg px-6 pb-16 pt-24">
        <SignupClient />
      </div>
      <MarketingFooter />
    </div>
  );
}
