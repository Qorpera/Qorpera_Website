import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { DataHostingClient } from "./client";

export const metadata: Metadata = {
  title: "Data & hosting - Qorpera",
  description:
    "How Qorpera hosts infrastructure, stores customer data, and separates operational products from infrastructure services.",
};

export default function DataHostingPage() {
  return (
    <>
      <DataHostingClient />
      <MarketingFooter />
    </>
  );
}
