import type { Metadata } from "next";
import { LandingClient } from "./landing-client";
import { MarketingFooter } from "@/components/marketing-footer";

export const metadata: Metadata = {
  title: { absolute: "Qorpera — AI workforce integration for company operations" },
  description:
    "Qorpera gives AI the company context and approval surfaces it needs to support real business operations: drafts, follow-ups, projects, and supervised action.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Qorpera — AI workforce integration for company operations",
    description:
      "Qorpera teaches AI how your company works, connects it to your tools, and turns operational tasks into supervised drafts, proposals, and approved action.",
    siteName: "Qorpera",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qorpera — AI workforce integration for company operations",
    description:
      "Qorpera teaches AI how your company works, connects it to your tools, and turns operational tasks into supervised action.",
  },
};

export default function HomePage() {
  return (
    <>
      <LandingClient />
      <MarketingFooter />
    </>
  );
}
