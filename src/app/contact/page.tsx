import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { ContactClient } from "./client";

export const metadata: Metadata = {
  title: "Kontakt — Qorpera",
  description: "Se hvad I overser i jeres egen drift. Vi forbinder jeres værktøjer og viser jer situationerne — live, på jeres data.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <ContactClient />
      <MarketingFooter />
    </div>
  );
}
