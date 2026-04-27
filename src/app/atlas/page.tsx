import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { ProductDetailPage } from "@/components/product-detail-page";

export const metadata: Metadata = {
  title: "Atlas - Qorpera",
  description:
    "Atlas maps the business context Qorpera needs before AI can work inside real operations.",
};

export default function AtlasPage() {
  return (
    <>
      <ProductDetailPage product="atlas" />
      <MarketingFooter />
    </>
  );
}
