import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { WorkDetailPage } from "@/components/work-detail-page";
import { getSiteUrl } from "@/lib/site-url";

const title = "Qorpera Desktop | Supervised AI execution for operations";
const description =
  "Qorpera Desktop is Qorpera's supervised AI execution layer for operations: proposals, drafts, follow-ups, and action with human approval.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/desktop",
  },
  openGraph: {
    title,
    description,
    url: "/desktop",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function DesktopPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Qorpera Desktop",
    alternateName: ["Desktop by Qorpera"],
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${getSiteUrl()}/desktop`,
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
      <WorkDetailPage />
      <MarketingFooter />
    </>
  );
}
