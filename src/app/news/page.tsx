import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { NewsClient } from "./client";

export const metadata: Metadata = {
  title: "News",
  description: "Company updates, product announcements, and public notes from Qorpera.",
};

export default function NewsPage() {
  return (
    <>
      <NewsClient />
      <MarketingFooter />
    </>
  );
}
