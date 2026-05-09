import type { Metadata } from "next";
import { MarketingCta } from "@/components/marketing-cta";
import { MarketingFooter } from "@/components/marketing-footer";
import { UseCasesClient } from "./client";

export const metadata: Metadata = {
  title: "Use cases — See how Qorpera works",
  description:
    "From signal to solution: see how Qorpera handles real situations across your systems — step by step.",
  alternates: { canonical: "/use-cases" },
};

export default function UseCasesPage() {
  return (
    <>
      <UseCasesClient />
      <MarketingCta />
      <MarketingFooter />
    </>
  );
}
