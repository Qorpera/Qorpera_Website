import type { Metadata } from "next";
import { OverviewClient } from "./overview-client";

export const metadata: Metadata = {
  title: "Dokumentation — Platformoverblik",
  description:
    "Forstå hvordan Qorpera forbinder jeres værktøjer, opbygger en vidensgraf, detekterer situationer og optjener AI-autonomi gennem tillidsgradienten.",
};

export default function DocsOverviewPage() {
  return <OverviewClient />;
}
