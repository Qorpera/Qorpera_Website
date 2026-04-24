import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { ContactClient } from "./client";

export const metadata: Metadata = {
  title: "Contact — Qorpera",
  description: "See what you're missing in your own operations. We connect your tools and show you the situations — live, on your data.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col">
      <div className="flex-1">
        <ContactClient />
      </div>
      <MarketingFooter />
    </div>
  );
}
