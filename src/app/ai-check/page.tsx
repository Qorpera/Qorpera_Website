import type { Metadata } from "next";
import { Calculator } from "./calculator";

export const metadata: Metadata = {
  title: { absolute: "AI Exposure Calculator — Qorpera" },
  description:
    "Find out how much of your team's work AI can already handle. Free, personalized AI exposure assessment in 2 minutes.",
  openGraph: {
    title: "How much of your business could AI already handle?",
    description:
      "Free AI exposure assessment. Get your personalized report in 2 minutes.",
    siteName: "Qorpera",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Qorpera AI Exposure Calculator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "How much of your business could AI already handle?",
    description:
      "Free AI exposure assessment. Get your personalized report in 2 minutes.",
    images: ["/og-image.png"],
  },
};

export default function AiCheckPage() {
  return <Calculator />;
}
