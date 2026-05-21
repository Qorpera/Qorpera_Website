import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { ProductDetailPage } from "@/components/product-detail-page";
import { getSiteUrl } from "@/lib/site-url";

const title = "Qorpera Cloud | AI company context platform";
const description =
  "Qorpera Cloud is Qorpera's private company context platform for AI: documents, customers, people, operating history, and business knowledge in one workspace.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/cloud",
  },
  openGraph: {
    title,
    description,
    url: "/cloud",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function CloudPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Qorpera Cloud",
    alternateName: ["Cloud by Qorpera"],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${getSiteUrl()}/cloud`,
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
      <ProductDetailPage product="cloud" />
      <MarketingFooter />
    </>
  );
}
