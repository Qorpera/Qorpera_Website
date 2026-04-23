import type { Metadata } from "next";
import { WaitingClient } from "./waiting-client";

export const metadata: Metadata = {
  title: { absolute: "Qorpera analyserer jeres data — AI-Tjek" },
  description:
    "Qorpera læser jeres Google Workspace og bygger fire vidensider fra mønstrene i jeres egne filer og e-mails.",
  robots: { index: false, follow: false },
};

export default function WikiSamplePage() {
  return <WaitingClient />;
}
