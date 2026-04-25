import type { Metadata } from "next";
import { WaitingClient } from "./waiting-client";

export const metadata: Metadata = {
  title: { absolute: "Qorpera analyserer jeres data — AI-Tjek" },
  description:
    "Qorpera læser din Gmail, Drive og Kalender og bygger fire vidensider fra mønstrene i dine egne filer og e-mails.",
  robots: { index: false, follow: false },
};

export default function WikiSamplePage() {
  return <WaitingClient />;
}
