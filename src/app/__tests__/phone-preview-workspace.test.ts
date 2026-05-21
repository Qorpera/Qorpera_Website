import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test, vi } from "vitest";

const root = process.cwd();

type Header = {
  key: string;
  value: string;
};

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

async function loadGlobalHeaders(nodeEnv: string, enablePhonePreview?: string) {
  const originalNodeEnv = process.env.NODE_ENV;
  const originalEnablePhonePreview = process.env.ENABLE_PHONE_PREVIEW;

  vi.resetModules();
  process.env.NODE_ENV = nodeEnv;

  if (enablePhonePreview === undefined) {
    delete process.env.ENABLE_PHONE_PREVIEW;
  } else {
    process.env.ENABLE_PHONE_PREVIEW = enablePhonePreview;
  }

  try {
    const nextConfig = (await import("../../../next.config")).default;
    const headersConfig = await nextConfig.headers?.();
    const globalHeaders = headersConfig?.find((entry) => entry.source === "/(.*)")?.headers;

    expect(globalHeaders).toBeDefined();
    return globalHeaders as Header[];
  } finally {
    if (originalNodeEnv === undefined) {
      delete process.env.NODE_ENV;
    } else {
      process.env.NODE_ENV = originalNodeEnv;
    }

    if (originalEnablePhonePreview === undefined) {
      delete process.env.ENABLE_PHONE_PREVIEW;
    } else {
      process.env.ENABLE_PHONE_PREVIEW = originalEnablePhonePreview;
    }

    vi.resetModules();
  }
}

function headerValue(headers: Header[], key: string) {
  const header = headers.find((item) => item.key === key);

  expect(header).toBeDefined();
  return header?.value ?? "";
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

  test("configures frame headers by phone preview environment", async () => {
    const developmentHeaders = await loadGlobalHeaders("development");
    const developmentCsp = headerValue(developmentHeaders, "Content-Security-Policy");

    expect(headerValue(developmentHeaders, "X-Frame-Options")).toBe("SAMEORIGIN");
    expect(developmentCsp).toContain("frame-src 'self'");
    expect(developmentCsp).toContain("frame-ancestors 'self'");

    const productionDefaultHeaders = await loadGlobalHeaders("production");
    const productionDefaultCsp = headerValue(productionDefaultHeaders, "Content-Security-Policy");

    expect(headerValue(productionDefaultHeaders, "X-Frame-Options")).toBe("DENY");
    expect(productionDefaultCsp).not.toContain("frame-src 'self'");
    expect(productionDefaultCsp).toContain("frame-ancestors 'none'");

    const productionPreviewHeaders = await loadGlobalHeaders("production", "true");
    const productionPreviewCsp = headerValue(productionPreviewHeaders, "Content-Security-Policy");

    expect(headerValue(productionPreviewHeaders, "X-Frame-Options")).toBe("SAMEORIGIN");
    expect(productionPreviewCsp).toContain("frame-src 'self'");
    expect(productionPreviewCsp).toContain("frame-ancestors 'self'");
  });

  test("renders a whitelisted iframe workspace with phone controls", () => {
    const workspace = readRepoFile("src/app/phone-preview/phone-preview-workspace.tsx");

    for (const route of [
      "/",
      "/cloud",
      "/desktop",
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

    expect(workspace).not.toContain('path: "/atlas"');
    expect(workspace).not.toContain('path: "/work"');
    expect(workspace).toContain("DEVICE_PRESETS");
    expect(workspace).toContain("iPhone SE");
    expect(workspace).toContain("iPhone 14 / 15");
    expect(workspace).toContain("Pixel 7");
    expect(workspace).toContain("Narrow stress");
    expect(workspace).toContain("orientation");
    expect(workspace).toContain("setRefreshKey");
    expect(workspace).toContain("<iframe");
    expect(workspace).toContain("frameSize.width + 24");
    expect(workspace).toContain("frameSize.height + 24");
    expect(workspace).toContain("rounded-[58px]");
    expect(workspace).toContain("rounded-[44px]");
    expect(workspace).toContain("Phone speaker");
    expect(workspace).toContain("not a strong isolation boundary");
    expect(workspace).toContain("sandbox=\"allow-scripts allow-same-origin allow-forms allow-popups\"");
    expect(workspace).toContain("src={frameSrc}");
    expect(workspace).toContain("Open page");
  });
});
