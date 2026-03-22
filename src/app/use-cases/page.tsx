import type { Metadata } from "next";
import { MarketingCta } from "@/components/marketing-cta";
import { MarketingFooter } from "@/components/marketing-footer";
import { UseCasesClient } from "./client";

export const metadata: Metadata = {
  title: "Eksempler — Se hvordan Qorpera arbejder",
  description:
    "Fra signal til løsning: se hvordan Qorpera håndterer reelle situationer på tværs af jeres systemer — trin for trin.",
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
