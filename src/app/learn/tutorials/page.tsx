import type { Metadata } from "next";
import { Suspense } from "react";
import { MarketingFooter } from "@/components/marketing-footer";
import { TutorialsClient } from "./client";

export const metadata: Metadata = {
  title: "Tutorials — Qorpera Demo Videos",
  description:
    "Qorpera Work demo videos are being finalized. Read more about Qorpera Work, Atlas, the platform, and documentation while the walkthroughs are prepared.",
  alternates: { canonical: "/learn/tutorials" },
};

export default function TutorialsPage() {
  return (
    <>
      <Suspense>
        <TutorialsClient />
      </Suspense>
      <MarketingFooter />
    </>
  );
}
