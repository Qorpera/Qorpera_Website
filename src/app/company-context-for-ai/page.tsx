import type { Metadata } from "next";
import { CommercialSeoPage } from "@/components/commercial-seo-page";
import { MarketingFooter } from "@/components/marketing-footer";
import { getCommercialSeoPage } from "@/lib/commercial-seo-pages";

const page = getCommercialSeoPage("company-context-for-ai");

export const metadata: Metadata = {
  title: { absolute: page.metaTitle },
  description: page.description,
  alternates: { canonical: "/company-context-for-ai" },
  openGraph: {
    title: page.metaTitle,
    description: page.description,
    url: "/company-context-for-ai",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: page.metaTitle,
    description: page.description,
  },
};

export default function CompanyContextForAiPage() {
  return (
    <>
      <CommercialSeoPage page={page} />
      <MarketingFooter />
    </>
  );
}
