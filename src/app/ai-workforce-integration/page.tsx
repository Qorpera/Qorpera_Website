import type { Metadata } from "next";
import { CommercialSeoPage } from "@/components/commercial-seo-page";
import { MarketingFooter } from "@/components/marketing-footer";
import { getCommercialSeoPage } from "@/lib/commercial-seo-pages";

const page = getCommercialSeoPage("ai-workforce-integration");

export const metadata: Metadata = {
  title: { absolute: page.metaTitle },
  description: page.description,
  alternates: { canonical: "/ai-workforce-integration" },
  openGraph: {
    title: page.metaTitle,
    description: page.description,
    url: "/ai-workforce-integration",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: page.metaTitle,
    description: page.description,
  },
};

export default function AiWorkforceIntegrationPage() {
  return (
    <>
      <CommercialSeoPage page={page} />
      <MarketingFooter />
    </>
  );
}
