import type { Metadata } from "next";
import { OverviewClient } from "./overview-client";

export const metadata: Metadata = {
  title: "Documentation — Platform overview",
  description:
    "Understand how Qorpera connects your tools, builds a knowledge graph, detects situations, and earns AI autonomy through the trust gradient.",
};

export default function DocsOverviewPage() {
  return <OverviewClient />;
}
