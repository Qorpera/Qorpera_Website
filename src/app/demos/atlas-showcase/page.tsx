import type { Metadata } from "next";
import { AtlasShowcasePreview } from "./preview-client";

export const metadata: Metadata = {
  title: "Atlas Showcase Motion Workspace",
};

export default function AtlasShowcasePage() {
  return <AtlasShowcasePreview />;
}

