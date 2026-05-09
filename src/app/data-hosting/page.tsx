import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { DataHostingClient } from "./client";

export const metadata: Metadata = {
  title: "Data & hosting | Qorpera",
  description:
    "How Qorpera handles data hosting, app indexing boundaries, retention, access control, AI processing, and human supervision.",
  alternates: { canonical: "/data-hosting" },
};

export default function DataHostingPage() {
  return (
    <>
      <DataHostingClient />
      <MarketingFooter />
    </>
  );
}
