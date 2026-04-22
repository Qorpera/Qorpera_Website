import type { Metadata } from "next";
import { BlogIndexClient } from "./client";
import { MarketingFooter } from "@/components/marketing-footer";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering and research notes from Qorpera on how to build reliable business AI agents — architecture, memory, context engineering, and the harness around frontier models.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Qorpera Blog — Engineering notes on business AI agents",
    description:
      "Deep-dives on the architecture behind reliable AI agents: memory systems, context engineering, closed-world reasoning, and the business harness around frontier models.",
    type: "website",
  },
};

export default function BlogIndexPage() {
  return (
    <>
      <BlogIndexClient />
      <MarketingFooter />
    </>
  );
}
