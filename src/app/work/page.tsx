import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { ProductDetailPage } from "@/components/product-detail-page";

export const metadata: Metadata = {
  title: "Work - Qorpera",
  description:
    "Work turns Qorpera's business context into supervised AI proposals, drafts, follow-ups, and operational execution.",
};

export default function WorkPage() {
  return (
    <>
      <ProductDetailPage product="work" />
      <MarketingFooter />
    </>
  );
}
