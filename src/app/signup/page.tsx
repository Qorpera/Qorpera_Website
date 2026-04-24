import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { SignupClient } from "./client";

export const metadata: Metadata = {
  title: "Private beta — Qorpera",
  description:
    "Qorpera is in private beta. If you'd like to work with us, reach out — we read every message.",
};

export default function SignupPage() {
  return (
    <div className="min-h-screen">
      <SignupClient />
      <MarketingFooter />
    </div>
  );
}
