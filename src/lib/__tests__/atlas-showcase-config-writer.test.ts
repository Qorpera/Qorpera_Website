import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import {
  applyAtlasComponentConfigUpdate,
  applyAtlasComponentConfigUpdates,
  saveAtlasComponentConfigVersion,
  validateAtlasComponentConfigUpdate,
} from "@/lib/atlas-showcase-config-writer";

describe("Atlas component config writer", () => {
  test("rejects unknown targets and fields", () => {
    expect(() =>
      validateAtlasComponentConfigUpdate({ target: "unknown", field: "text.fontSize", value: 70 })
    ).toThrow("Unknown config target");

    expect(() =>
      validateAtlasComponentConfigUpdate({ target: "status-check", field: "text.unknown", value: 70 })
    ).toThrow("Unknown config field");
  });

  test("rejects values outside the allowed range", () => {
    expect(() =>
      validateAtlasComponentConfigUpdate({ target: "status-check", field: "text.fontSize", value: 400 })
    ).toThrow("outside allowed range");
  });

  test("rewrites one allowed status config field without changing other content", () => {
    const dir = mkdtempSync(join(tmpdir(), "atlas-config-"));
    const file = join(dir, "status-check.config.ts");
    writeFileSync(
      file,
      [
        "export const atlasStatusCheckConfig = {",
        "  text: {",
        "    fontSize: 68,",
        "    fontWeight: 700,",
        "  },",
        "} as const;",
        "",
      ].join("\n")
    );

    applyAtlasComponentConfigUpdate(
      { target: "status-check", field: "text.fontSize", value: 72 },
      { "status-check": file }
    );

    const updated = readFileSync(file, "utf8");
    expect(updated).toContain("fontSize: 72");
    expect(updated).toContain("fontWeight: 700");
  });

  test("validates approved font strings and rejects arbitrary font strings", () => {
    expect(
      validateAtlasComponentConfigUpdate({
        target: "status-check",
        field: "text.fontFamily",
        value: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      })
    ).toMatchObject({ value: expect.stringContaining("ui-sans-serif") });

    expect(() =>
      validateAtlasComponentConfigUpdate({
        target: "status-check",
        field: "text.fontFamily",
        value: '"Papyrus", fantasy',
      })
    ).toThrow("Unsupported font");
  });

  test("rewrites caption content and timing fields in one bulk update", () => {
    const dir = mkdtempSync(join(tmpdir(), "atlas-config-"));
    const file = join(dir, "captions.config.ts");
    writeFileSync(
      file,
      [
        "export const atlasCaptionConfig = {",
        "  screenCaptions: [",
        "    {",
        "      id: \"customers\",",
        "      start: 504,",
        "      end: 548,",
        "      eyebrow: \"Generated tab\",",
        "      title: \"Customer spreadsheet\",",
        "      detail: \"Old detail\",",
        "    },",
        "  ],",
        "  workspaceCaptions: [",
        "    {",
        "      id: \"workspace-prompt\",",
        "      start: 426,",
        "      end: 500,",
        "      text: \"Old workspace caption\",",
        "    },",
        "  ],",
        "  screenTransition: {",
        "    enterFrames: 10,",
        "  },",
        "} as const;",
        "",
      ].join("\n")
    );

    applyAtlasComponentConfigUpdates(
      [
        { target: "captions", field: "screenCaptions.0.title", value: "Ranked customers" },
        { target: "captions", field: "workspaceCaptions.0.text", value: "Workspace caption updated" },
        { target: "captions", field: "screenTransition.enterFrames", value: 14 },
      ],
      { captions: file }
    );

    const updated = readFileSync(file, "utf8");
    expect(updated).toContain('title: "Ranked customers"');
    expect(updated).toContain('text: "Workspace caption updated"');
    expect(updated).toContain("enterFrames: 14");
  });

  test("saves timestamped component config versions", () => {
    const dir = mkdtempSync(join(tmpdir(), "atlas-config-"));
    const versionsDir = join(dir, "versions");
    const logo = join(dir, "logo-mark.config.ts");
    const status = join(dir, "status-check.config.ts");
    const captions = join(dir, "captions.config.ts");
    writeFileSync(logo, "export const logo = true;\n");
    writeFileSync(status, "export const status = true;\n");
    writeFileSync(captions, "export const captions = true;\n");

    const version = saveAtlasComponentConfigVersion({
      now: new Date("2026-05-09T17:30:00.000Z"),
      paths: { "logo-mark": logo, "status-check": status, captions },
      versionsDir,
    });

    expect(version.versionId).toBe("2026-05-09T17-30-00-000Z");
    expect(existsSync(join(version.directory, "logo-mark.config.ts"))).toBe(true);
    expect(existsSync(join(version.directory, "status-check.config.ts"))).toBe(true);
    expect(existsSync(join(version.directory, "captions.config.ts"))).toBe(true);
  });
});
