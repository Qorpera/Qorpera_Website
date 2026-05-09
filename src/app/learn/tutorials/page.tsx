import type { Metadata } from "next";
import { Suspense } from "react";
import { MarketingFooter } from "@/components/marketing-footer";
import { TutorialsClient } from "./client";

export const metadata: Metadata = {
  title: "Tutorials — Learn Qorpera Atlas",
  description:
    "Learn how Qorpera Atlas starts from prepared Danish company profiles, connects your knowledge tools, and turns company context into real operational work.",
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
