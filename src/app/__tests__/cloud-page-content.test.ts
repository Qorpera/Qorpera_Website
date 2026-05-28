import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { metadata as cloudMetadata } from "@/app/cloud/page";

function readRepoFile(path: string) {
  return readFileSync(join(process.cwd(), path), "utf8")
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n");
}

describe("Cloud page content contract", () => {
  test("restores the Atlas visual as a Cloud product page", () => {
    const route = readRepoFile("src/app/cloud/page.tsx");
    const component = readRepoFile("src/components/product-detail-page.tsx");
    const css = readRepoFile("src/app/globals.css");
    const downloads = readRepoFile("src/lib/downloads.ts");

    expect(existsSync(join(process.cwd(), "src/app/cloud/page.tsx"))).toBe(true);
    expect(route).toContain('canonical: "/cloud"');
    expect(route).toContain("Qorpera Cloud");
    expect(route).toContain('<ProductDetailPage product="cloud" />');
    expect(route).not.toContain("Qorpera Atlas");
    expect(route).not.toContain("Atlas by Qorpera");

    expect(component).toContain('type ProductKey = "cloud"');
    expect(component).toContain("Qorpera Cloud");
    expect(component).toContain("AtlasHomepageVisual");
    expect(component).toContain("atlas-machine-stage");
    expect(component).toContain("CloudOperatingModelSection");
    expect(component).toContain("Agents need a core.");
    expect(component).toContain("In the cloud");
    expect(component).toContain("Cloud works with agents");
    expect(component).toContain("cloud-orchestration-model");
    expect(component).toContain("cloud-orchestration-core");
    expect(component).toContain("cloud-agent-module");
    expect(component).toContain("cloud-work-surface");
    expect(component).toContain("cloud-flow-dot-agent-in");
    expect(component).toContain("cloud-core-interface-line");
    expect(component).toContain("agentic models");
    expect(component).toContain("href={QORPERA_DESKTOP_DOWNLOAD_URL}");
    expect(component).toContain("cloud-orchestration-model");
    expect(component).toContain("cloud-flow-dot");
    expect(downloads).toContain("Qorpera-Windows-x64-setup.exe");
    expect(component).toContain("Download Qorpera");
    expect(component).not.toContain("/signup?product=qorpera-cloud");
    expect(component).not.toContain("Try Atlas");
    expect(component).not.toContain("Qorpera Atlas");
    expect(component).not.toContain("Atlas by Qorpera");
    expect(component).not.toContain("EdgeOperatingModelDiagram");
    expect(component).not.toContain("CloudArchitectureTile");
    expect(component).not.toContain("cloud-flow-dot-input");
    expect(component).not.toContain("cloud-orchestration-rail-context");
    expect(css).toContain(".atlas-page-hero {");
    expect(css).toContain(".atlas-page-visual .atlas-machine-stage {");
    expect(css).toContain(".atlas-page-lower-band");
    expect(css).toContain(".cloud-operating-model-section");
    expect(css).toContain(".cloud-orchestration-model");
    expect(css).toContain(".cloud-orchestration-core");
    expect(css).toContain("@keyframes cloudDashFlow");
    expect(css).not.toContain(".atlas-expanded-cta a {\n.atlas-page-hero");
  });

  test("uses branded Cloud metadata", () => {
    expect(cloudMetadata.title).toEqual({
      absolute: "Qorpera Cloud | AI company context platform",
    });
    expect(cloudMetadata.alternates).toEqual({ canonical: "/cloud" });
    expect(cloudMetadata.openGraph?.url).toBe("/cloud");
  });
});
