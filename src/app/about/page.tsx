import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { AboutClient } from "./client";

export const metadata: Metadata = {
  title: "About — Why we built Qorpera",
  description:
    "AI can already do most of it. It just doesn't know your business. Qorpera connects your tools, builds context, and catches what you'd otherwise miss.",
};

export default function AboutPage() {
  return (
    <>
      <AboutClient />
      <MarketingFooter />
    </>
  );
}
