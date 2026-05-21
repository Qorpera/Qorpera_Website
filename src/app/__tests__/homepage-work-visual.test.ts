import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8")
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n");
}

describe("homepage product visual band", () => {
  test("keeps the deployed two-product homepage illustration", () => {
    const landing = readRepoFile("src/app/landing-client.tsx");
    const homepageCopy = readRepoFile("src/lib/homepage-i18n.ts");
    const cloudPage = readRepoFile("src/components/product-detail-page.tsx");
    const workPage = readRepoFile("src/components/work-detail-page.tsx");
    const css = readRepoFile("src/app/globals.css");

    expect(landing).toContain("useEffect");
    expect(landing).toContain("homepageProductVisualsRef");
    expect(landing).toContain("homepageVisualStyle");
    expect(landing).toContain("AtlasHomepageVisual");
    expect(landing).toContain("WorkHomepageVisual");
    expect(landing).toContain("homepage-product-visuals");
    expect(landing).toContain('href="/cloud"');
    expect(landing).toContain('href="/work"');
    expect(landing).not.toContain('href="/atlas"');
    expect(landing).toContain("<span>AI Work</span>");
    expect(landing).toContain("<span>Integration</span>");
    expect(landing).toContain("Read More");
    expect(landing).not.toContain("<span>Desktop</span>");

    expect(homepageCopy).toContain("visuals_work_title");
    expect(homepageCopy).toContain("visuals_work_body");
    expect(homepageCopy).toContain("visuals_cloud_title");
    expect(homepageCopy).toContain("visuals_cloud_body");
    expect(homepageCopy).not.toContain("visuals_atlas_title");

    expect(cloudPage).toContain("export function AtlasHomepageVisual");
    expect(workPage).toContain("export function WorkHomepageVisual");
    expect(workPage).toContain("WorkMachineFigure");
    expect(workPage).toContain("showHomepageScreenFigures");

    expect(css).toContain("/* Homepage Atlas and Work visual band */");
    expect(css).toContain(".homepage-product-visuals");
    expect(css).toContain(".homepage-atlas-visual");
    expect(css).toContain(".homepage-work-visual");
  });
});
