import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { AboutClient } from "./client";

export const metadata: Metadata = {
  title: "Om — Derfor byggede vi Qorpera",
  description:
    "AI kan allerede det meste. Den kender bare ikke din virksomhed. Qorpera forbinder dine værktøjer, opbygger kontekst og fanger de ting, du ellers overser.",
};

export default function AboutPage() {
  return (
    <>
      <AboutClient />
      <MarketingFooter />
    </>
  );
}
