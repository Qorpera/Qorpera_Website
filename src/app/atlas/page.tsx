import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { ProductDetailPage } from "@/components/product-detail-page";
import { getSiteUrl } from "@/lib/site-url";

const title = "Atlas by Qorpera | AI company context platform";
const description =
  "Atlas is Qorpera's private company context platform for AI: documents, customers, people, operating history, and business knowledge in one workspace.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/atlas",
  },
  openGraph: {
    title,
    description,
    url: "/atlas",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function AtlasPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Atlas",
    alternateName: ["Qorpera Atlas", "Atlas by Qorpera"],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${getSiteUrl()}/atlas`,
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
      <ProductDetailPage product="atlas" />
      <MarketingFooter />
    </>
  );
}
