import type { Metadata } from "next";
import { BlogIndexClient } from "@/app/blog/client";
import { MarketingFooter } from "@/components/marketing-footer";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research notes from Qorpera on how to build reliable business AI agents — architecture, memory, context engineering, and the harness around frontier models.",
  alternates: { canonical: "/research" },
  openGraph: {
    title: "Qorpera Research — Notes on business AI agents",
    description:
      "Deep-dives on the architecture behind reliable AI agents: memory systems, context engineering, closed-world reasoning, and the business harness around frontier models.",
    type: "website",
  },
};

export default function ResearchPage() {
  return (
    <>
      <BlogIndexClient />
      <MarketingFooter />
    </>
  );
}
