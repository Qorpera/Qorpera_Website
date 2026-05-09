import { describe, expect, test } from "vitest";
import { atlasCaptionConfig, atlasLogoMarkConfig, atlasStatusCheckConfig, atlasTextFontOptions } from "@/motion/atlas/component-config";

describe("Atlas component lab config", () => {
  test("exposes logo mark defaults used by the opening scene and status checks", () => {
    expect(atlasLogoMarkConfig.opening).toMatchObject({
      markSize: 118,
      tileSize: 27,
      sideSpread: 2,
    });
    expect(atlasLogoMarkConfig.status).toMatchObject({
      markSize: 118,
      tileSize: expect.any(Number),
      planningEyeScaleBoost: 0,
    });
    expect(atlasLogoMarkConfig.status.tileSize).toBeGreaterThan(0);
  });

  test("exposes status check typography and timing defaults", () => {
    expect(atlasStatusCheckConfig.text).toMatchObject({
      fontSize: 68,
      fontWeight: 700,
      letterSpacing: 1.2,
      lineHeight: 1.16,
    });
    expect(atlasStatusCheckConfig.states.map((state) => state.label)).toEqual([
      "Reading",
      "Mapping",
      "Writing",
    ]);
  });

  test("exposes approved font dropdown options", () => {
    expect(atlasTextFontOptions.map((font) => font.label)).toContain("System sans");
    expect(atlasTextFontOptions.map((font) => font.label)).toContain("Archivo");
  });

  test("exposes editable caption content and transition defaults", () => {
    expect(atlasCaptionConfig.screenCaptions).toHaveLength(3);
    expect(atlasCaptionConfig.workspaceCaptions.length).toBeGreaterThan(3);
    expect(atlasCaptionConfig.screenCaptions[0]).toMatchObject({
      eyebrow: "Generated tab",
      title: "Customer spreadsheet",
      start: 504,
      end: 548,
    });
    expect(atlasCaptionConfig.screenTransition).toMatchObject({
      enterFrames: 10,
      exitFrames: 10,
      scaleAmount: 0.015,
    });
    expect(atlasCaptionConfig.workspaceTransition).toMatchObject({
      enterFrames: 10,
      exitFrames: 12,
      yOffset: 12,
    });
  });
});
