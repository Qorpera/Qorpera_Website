import type { Metadata } from "next";
import { CommercialSeoPage } from "@/components/commercial-seo-page";
import { MarketingFooter } from "@/components/marketing-footer";
import { getCommercialSeoPage } from "@/lib/commercial-seo-pages";

const page = getCommercialSeoPage("supervised-ai-execution");

export const metadata: Metadata = {
  title: { absolute: page.metaTitle },
  description: page.description,
  alternates: { canonical: "/supervised-ai-execution" },
  openGraph: {
    title: page.metaTitle,
    description: page.description,
    url: "/supervised-ai-execution",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: page.metaTitle,
    description: page.description,
  },
};

export default function SupervisedAiExecutionPage() {
  return (
    <>
      <CommercialSeoPage page={page} />
      <MarketingFooter />
    </>
  );
}
