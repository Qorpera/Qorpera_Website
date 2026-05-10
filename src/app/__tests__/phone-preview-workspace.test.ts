import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("phone preview workspace", () => {
  test("gates the workspace from accidental production exposure", () => {
    const page = readRepoFile("src/app/phone-preview/page.tsx");

    expect(page).toContain("export const dynamic = \"force-dynamic\";");
    expect(page).toContain("process.env.NODE_ENV === \"production\"");
    expect(page).toContain("process.env.ENABLE_PHONE_PREVIEW !== \"true\"");
    expect(page).toContain("notFound()");
    expect(page).toContain("<PhonePreviewWorkspace />");
  });

  test("allows same-origin framing only for the internal phone preview mode", () => {
    const config = readRepoFile("next.config.ts");

    expect(config).toContain("phonePreviewFramesEnabled");
    expect(config).toContain("process.env.ENABLE_PHONE_PREVIEW === \"true\"");
    expect(config).toContain("phonePreviewFramesEnabled ? \"SAMEORIGIN\" : \"DENY\"");
    expect(config).toContain("phonePreviewFramesEnabled ? \"frame-ancestors 'self'\" : \"frame-ancestors 'none'\"");
    expect(config).toContain("phonePreviewFramesEnabled ? \"frame-src 'self'");
  });

  test("renders a whitelisted iframe workspace with phone controls", () => {
    const workspace = readRepoFile("src/app/phone-preview/phone-preview-workspace.tsx");

    for (const route of [
      "/",
      "/atlas",
      "/work",
      "/ai-check",
      "/data-hosting",
      "/use-cases",
      "/documents",
      "/signup",
      "/contact",
      "/about",
    ]) {
      expect(workspace).toContain(`path: "${route}"`);
    }

    expect(workspace).toContain("DEVICE_PRESETS");
    expect(workspace).toContain("iPhone SE");
    expect(workspace).toContain("iPhone 14 / 15");
    expect(workspace).toContain("Pixel 7");
    expect(workspace).toContain("Narrow stress");
    expect(workspace).toContain("orientation");
    expect(workspace).toContain("setRefreshKey");
    expect(workspace).toContain("<iframe");
    expect(workspace).toContain("not a strong isolation boundary");
    expect(workspace).toContain("sandbox=\"allow-scripts allow-same-origin allow-forms allow-popups\"");
    expect(workspace).toContain("src={frameSrc}");
    expect(workspace).toContain("Open page");
  });
});
