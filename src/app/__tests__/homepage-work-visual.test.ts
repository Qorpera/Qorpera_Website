import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8")
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n");
}

describe("homepage Work visual band", () => {
  test("presents Work without an Atlas product card", () => {
    const landing = readRepoFile("src/app/landing-client.tsx");
    const homepageCopy = readRepoFile("src/lib/homepage-i18n.ts");
    const workPage = readRepoFile("src/components/work-detail-page.tsx");
    const css = readRepoFile("src/app/globals.css");

    expect(landing).toContain("WorkHomepageVisual");
    expect(landing).toContain("homepage-product-visuals");
    expect(landing).toContain('href="/work"');
    expect(landing).not.toContain("AtlasHomepageVisual");
    expect(landing).not.toContain('href="/atlas"');

    expect(homepageCopy).toContain("visuals_work_title");
    expect(homepageCopy).toContain("visuals_work_body");
    expect(homepageCopy).not.toContain("visuals_atlas_title");
    expect(homepageCopy).not.toContain("visuals_atlas_body");

    expect(workPage).toContain("export function WorkHomepageVisual");
    expect(workPage).toContain("WorkMachineFigure");
    expect(workPage).toContain("showHomepageScreenFigures");

    expect(css).toContain("/* Homepage Work visual band */");
    expect(css).toContain(".homepage-product-visuals");
    expect(css).toContain(".homepage-work-visual");
    expect(css).not.toContain(".homepage-atlas-visual");
  });
});
