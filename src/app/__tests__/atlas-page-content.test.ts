import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { metadata as atlasMetadata } from "@/app/atlas/page";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("Atlas page content contract", () => {
  test("keeps Atlas indexable with product metadata", () => {
    expect(atlasMetadata.title).toEqual({
      absolute: "Atlas by Qorpera | AI company context platform",
    });
    expect(atlasMetadata.alternates).toEqual({ canonical: "/atlas" });
  });

  test("uses a stripped split Atlas hero", () => {
    const route = readRepoFile("src/app/atlas/page.tsx");
    const component = readRepoFile("src/components/product-detail-page.tsx");
    const shell = readRepoFile("src/components/operator-shell.tsx");
    const css = readRepoFile("src/app/globals.css");

    expect(route).toContain("<ProductDetailPage product=\"atlas\" />");
    expect(component).toContain("function AtlasPageHero");
    expect(component).toContain("function AtlasPageVisual");
    expect(component).toContain("<AtlasPageHero lang={lang} />");
    expect(component).not.toContain("<AtlasContextMachineSection hero lang={lang} />");
    expect(component).toContain("Qorpera");
    expect(component).toContain("<span>Atlas</span>");
    expect(component).toContain("Connect your data, and supercharge your work with AI");
    expect(component).toContain('href="/signup?product=qorpera-atlas"');
    expect(component).toContain(">Try Atlas</Link>");
    expect(component).not.toContain("Continue reading");
    expect(component).toContain("id={isAtlas ? \"atlas-details\" : undefined}");
    expect(component).toContain("product-page-lower-band atlas-page-lower-band");
    expect(component).toContain("product-page-detail-grid atlas-page-detail-grid");
    expect(component).toContain("AI shaped for real work.");
    expect(component).toContain("Build your private company profile.");
    expect(component).toContain(
      '? "flex min-h-[390px] h-full flex-col border border-[rgba(15,17,23,0.18)] bg-white p-8 sm:p-10"',
    );
    expect(component).not.toContain(
      '? "flex min-h-[390px] h-full flex-col border border-[rgba(15,17,23,0.18)] bg-[var(--surface-warm)] p-8 sm:p-10"',
    );
    expect(component).toContain("product-page-cta-section atlas-page-cta-section");
    expect(component).toContain("pageVisual");
    expect(component).toContain("strippedModel");
    expect(component).toContain("const shouldShowSearch = !strippedModel;");
    expect(component).toContain("const shouldShowCursor = !strippedModel;");
    expect(component).toContain("const shouldShowOrbitWindows = !strippedModel || pageVisual;");
    expect(component).toContain("const shouldShowProfileNote = !strippedModel;");
    expect(component).toContain("const shouldShowVisualBrand = !strippedModel;");
    expect(component).toContain("const shouldShowChatCards = showChatCards && !strippedModel;");
    expect(component).toContain("const shouldShowExpandedCta = showExpandedCta && !strippedModel;");
    expect(component).toContain("const shouldShowHomepageProfileCard = showHomepageProfileCard && (!strippedModel || pageVisual);");
    expect(component).toContain("showChatCards={false}");
    expect(component).toContain("showExpandedCta={false}");
    expect(component).toContain("showHomepageProfileCard");
    expect(component).toContain("Context Profile");
    expect(component).toContain("homepageOrbitRadiusScale={0.89}");

    expect(css).toContain(".atlas-page-hero");
    expect(css).toContain("margin-left: calc(50% - 50vw);");
    expect(css).toContain("--atlas-page-hero-bg: var(--surface);");
    expect(css).toContain("grid-template-columns: minmax(320px, 0.86fr) minmax(480px, 1.14fr);");
    expect(css).toContain(".product-page-lower-band");
    expect(css).toContain("--product-detail-band: #dbdad0;");
    expect(css).toContain("--product-detail-top-pad: 120px;");
    expect(css).toMatch(/\.product-page-lower-band \{[\s\S]*?background: var\(--product-detail-band\);/);
    expect(css).toMatch(/\.product-page-detail-grid \{[\s\S]*?padding: var\(--product-detail-top-pad\) 24px 64px;/);
    expect(css).toMatch(
      /\.atlas-page-hero-copy a \{[\s\S]*?font-family: Arial, Helvetica, sans-serif;[\s\S]*?font-weight: 400;[\s\S]*?letter-spacing: 0\.01em;/,
    );
    expect(css).toContain(".atlas-page-visual .atlas-machine-section");
    expect(css).toContain(".atlas-page-visual .atlas-machine-visual");
    expect(css).toContain(".atlas-page-visual .atlas-machine-stage");
    expect(css).toContain("background-color: var(--atlas-page-hero-bg);");
    expect(css).toContain("transform: translateX(calc(-50% + var(--atlas-page-x))) translateY(var(--atlas-page-y)) scale(var(--atlas-page-scale));");
    expect(css).toContain(".atlas-page-visual .atlas-space-plane");
    expect(css).toContain("background: rgba(247, 247, 246, 0.74);");
    expect(css).toContain(".atlas-page-visual .atlas-machine-ring {\n  display: none;");
    expect(css).toContain(".atlas-page-visual .atlas-space-plane {\n  z-index: 3 !important;");
    expect(css).toContain(".atlas-page-visual .atlas-space-plane-dark");
    expect(css).toContain(".atlas-page-visual .atlas-orbit-window");
    expect(css).toContain("background: rgba(247, 247, 246, 0.82);");
    expect(css).toContain(".atlas-page-visual .atlas-window-bar,\n.atlas-page-visual .atlas-orbit-window p {\n  display: none;");
    expect(css).toMatch(
      /\.atlas-page-visual \.atlas-orbit-window strong \{[\s\S]*?font-family: Arial, Helvetica, sans-serif;[\s\S]*?font-weight: 400;/,
    );
    expect(css).toContain("place-items: center;");
    expect(css).toContain(".atlas-page-visual .atlas-homepage-profile-card");
    expect(css).toMatch(
      /\.atlas-page-visual \.atlas-homepage-profile-card \{[\s\S]*?background: #fff;/,
    );
    expect(css).toMatch(
      /\.atlas-page-visual \.atlas-homepage-profile-card strong \{[\s\S]*?font-family: var\(--font-newsreader\), Georgia, serif;[\s\S]*?font-weight: 700;/,
    );
    expect(css).toContain("box-shadow: none;");

    expect(shell).not.toContain("usePathname");
    expect(shell).not.toContain("pathname === \"/work\" || pathname === \"/atlas\"");
    expect(shell).not.toContain("bg-[rgba(255,255,255,0.86)]");
    expect(shell).toContain("bg-[rgba(247,247,246,0.85)]");
  });
});
