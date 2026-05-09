import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";
import { atlasCaptionConfig, atlasLogoMarkConfig, atlasStatusCheckConfig } from "@/motion/atlas/component-config";

const atlasShowcaseSource = readFileSync(
  fileURLToPath(new URL("../AtlasShowcase.tsx", import.meta.url)),
  "utf8"
);

function getStyleBlock(name: string) {
  return atlasShowcaseSource.match(
    new RegExp(`${name}:\\s*{(?<body>[\\s\\S]*?)^\\s*},`, "m")
  )?.groups?.body;
}

describe("Atlas showcase status typography", () => {
  test("uses a generic text font for working status checks", () => {
    const workingStatusTextStyle = getStyleBlock("workingStatusText");

    expect(workingStatusTextStyle).toBeTruthy();
    expect(atlasStatusCheckConfig.text.fontFamily).toContain("ui-sans-serif");
    expect(atlasStatusCheckConfig.text.fontFamily).not.toMatch(/cursive|Brush Script|Segoe Script|Z003|URW Chancery/);
    expect(workingStatusTextStyle).toContain("fontFamily: atlasStatusCheckConfig.text.fontFamily");
  });

  test("keeps status check descenders visible with a taller text box", () => {
    const workingStatusTextStyle = getStyleBlock("workingStatusText");
    const animatedStatusTextStyle = getStyleBlock("animatedStatusText");

    expect(atlasStatusCheckConfig.text.fontSize).toBe(68);
    expect(atlasStatusCheckConfig.text.letterSpacing).toBe(1.2);
    expect(atlasStatusCheckConfig.text.lineHeight).toBe(1.16);
    expect(workingStatusTextStyle).toContain("fontSize: atlasStatusCheckConfig.text.fontSize");
    expect(workingStatusTextStyle).toContain("letterSpacing: atlasStatusCheckConfig.text.letterSpacing");
    expect(workingStatusTextStyle).toContain('overflow: "visible"');
    expect(animatedStatusTextStyle).toContain("lineHeight: atlasStatusCheckConfig.text.lineHeight");
  });
});

describe("Atlas showcase status mark", () => {
  test("uses configurable tile geometry during status checks", () => {
    expect(atlasLogoMarkConfig.status.tileSize).toBeGreaterThan(0);
    expect(atlasShowcaseSource).toContain("tileSize={atlasLogoMarkConfig.status.tileSize}");
    expect(atlasShowcaseSource).not.toContain("sideSpreadOverride={2}");
  });
});

describe("Atlas showcase captions", () => {
  test("renders screen and workspace captions from component config", () => {
    expect(atlasCaptionConfig.screenCaptions[0].title).toBe("Customer spreadsheet");
    expect(atlasShowcaseSource).toContain("atlasCaptionConfig.screenCaptions.map");
    expect(atlasShowcaseSource).toContain("atlasCaptionConfig.workspaceCaptions.find");
    expect(atlasShowcaseSource).toContain("atlasCaptionConfig.screenTransition.enterFrames");
    expect(atlasShowcaseSource).toContain("atlasCaptionConfig.workspaceTransition.yOffset");
  });
});
