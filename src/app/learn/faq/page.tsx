import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { FaqSearchClient } from "./client";

const title = "Qorpera FAQ | Find the right page";
const description =
  "Search Qorpera's product pages, AI adoption guides, company context pages, supervised execution resources, use cases, tutorials, and research.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/learn/faq" },
  openGraph: {
    title,
    description,
    url: "/learn/faq",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function LearnFaqPage() {
  return (
    <>
      <FaqSearchClient />
      <MarketingFooter />
    </>
  );
}
