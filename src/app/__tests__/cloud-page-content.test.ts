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
    expect(component).toContain("/signup?product=qorpera-cloud");
    expect(component).toContain("Download Qorpera");
    expect(component).not.toContain("Try Atlas");
    expect(component).not.toContain("Qorpera Atlas");
    expect(component).not.toContain("Atlas by Qorpera");
    expect(css).toContain(".atlas-page-hero {");
    expect(css).toContain(".atlas-page-visual .atlas-machine-stage {");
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
