import type { Metadata } from "next";
import { MarketingFooter } from "@/components/marketing-footer";
import { SignupClient } from "./client";

export const metadata: Metadata = {
  title: "Private beta — Qorpera",
  description:
    "Qorpera is in private beta. If you'd like to work with us, reach out — we read every message.",
};

export default function SignupPage() {
  // Flex column with min-height of viewport-minus-header keeps the footer
  // pinned to the bottom when the form is shorter than the viewport —
  // otherwise the body background peeked through below the footer.
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col">
      <div className="flex-1">
        <SignupClient />
      </div>
      <MarketingFooter />
    </div>
  );
}
