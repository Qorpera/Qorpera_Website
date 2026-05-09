import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";

const previewSource = readFileSync(
  fileURLToPath(new URL("../preview-client.tsx", import.meta.url)),
  "utf8"
);
const labSource = readFileSync(
  fileURLToPath(new URL("../component-lab.tsx", import.meta.url)),
  "utf8"
);

describe("Atlas component lab wiring", () => {
  test("adds a Components mode to the Atlas showcase workspace", () => {
    expect(previewSource).toContain("Components");
    expect(previewSource).toContain("<AtlasComponentLab");
  });

  test("saves edits through the dev-only config API", () => {
    expect(labSource).toContain("/api/demos/atlas-showcase/config");
    expect(labSource).toContain("Logo mark");
    expect(labSource).toContain("Status check");
    expect(labSource).toContain("Captions");
  });

  test("re-observes the timeline preview after switching back from Components", () => {
    expect(previewSource).toContain("const [viewportElement, setViewportElement]");
    expect(previewSource).toContain("ref={setViewportElement}");
    expect(previewSource).toContain("[viewportElement]");
    expect(previewSource).toContain("width > 0");
  });

  test("offers component revert, version save, and font dropdown controls", () => {
    expect(labSource).toContain("Save version");
    expect(labSource).toContain("Revert");
    expect(labSource).toContain("FontSelect");
    expect(labSource).toContain("atlasTextFontOptions");
    expect(labSource).toContain('action: "save-version"');
  });

  test("edits caption content and transition fields through config API updates", () => {
    expect(labSource).toContain("CaptionPreview");
    expect(labSource).toContain("CaptionsControls");
    expect(labSource).toContain("screenCaptions");
    expect(labSource).toContain("workspaceCaptions");
    expect(labSource).toContain("screenTransition.enterFrames");
    expect(labSource).toContain("workspaceTransition.yOffset");
    expect(labSource).toContain("screenCaptions.${index}.title");
  });
});
