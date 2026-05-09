import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { ProductDetailPage } from "@/components/product-detail-page";
import { getSiteUrl } from "@/lib/site-url";

const title = "Work by Qorpera | Supervised AI execution for operations";
const description =
  "Work is Qorpera's supervised AI execution layer for operations: proposals, drafts, follow-ups, and action with human approval.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title,
    description,
    url: "/work",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function WorkPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Work",
    alternateName: ["Qorpera Work", "Work by Qorpera"],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${getSiteUrl()}/work`,
    description,
    publisher: {
      "@type": "Organization",
      name: "Qorpera",
      url: getSiteUrl(),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ProductDetailPage product="work" />
      <MarketingFooter />
    </>
  );
}
