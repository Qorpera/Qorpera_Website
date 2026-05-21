import { describe, expect, test } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import manifest from "@/app/manifest";
import { metadata as homeMetadata } from "@/app/page";
import { metadata as cloudMetadata } from "@/app/cloud/page";
import { metadata as desktopMetadata } from "@/app/desktop/page";
import { metadata as aiCheckMetadata } from "@/app/ai-check/page";
import { metadata as useCasesMetadata } from "@/app/use-cases/page";
import { metadata as dataHostingMetadata } from "@/app/data-hosting/page";
import { metadata as faqMetadata } from "@/app/learn/faq/page";
import { metadata as aiWorkforceIntegrationMetadata } from "@/app/ai-workforce-integration/page";
import { metadata as companyContextMetadata } from "@/app/company-context-for-ai/page";
import { metadata as supervisedExecutionMetadata } from "@/app/supervised-ai-execution/page";
import { metadata as workingWithAiMetadata } from "@/app/blog/working-with-ai/page";
import { metadata as economicsMetadata } from "@/app/blog/economics-of-ai-supervised-enterprises/page";
import nextConfig from "../../../next.config";

describe("crawl metadata", () => {
  test("strips whitespace from the configured site URL in robots.txt", () => {
    process.env.NEXT_PUBLIC_APP_URL = "https://qorpera.com\n";

    expect(robots().sitemap).toBe("https://qorpera.com/sitemap.xml");
  });

  test("strips whitespace from the configured site URL in sitemap entries", () => {
    process.env.NEXT_PUBLIC_APP_URL = "https://qorpera.com\n";

    const entries = sitemap();

    expect(entries[0]?.url).toBe("https://qorpera.com");
    expect(entries.map((entry) => entry.url)).not.toContain("https://qorpera.com/atlas");
    expect(entries.map((entry) => entry.url)).not.toContain("https://qorpera.com/work");
    expect(entries.map((entry) => entry.url)).toContain("https://qorpera.com/cloud");
    expect(entries.map((entry) => entry.url)).toContain("https://qorpera.com/desktop");
  });

  test("redirects www traffic to the apex domain", async () => {
    const redirects = await nextConfig.redirects?.();

    expect(redirects).toContainEqual({
      source: "/:path*",
      has: [{ type: "host", value: "www.qorpera.com" }],
      destination: "https://qorpera.com/:path*",
      permanent: true,
    });
  });

  test("redirects the retired platform page to Desktop", async () => {
    const redirects = await nextConfig.redirects?.();
    const urls = sitemap().map((entry) => entry.url);

    expect(redirects).toContainEqual({
      source: "/platform",
      destination: "/desktop",
      permanent: true,
    });
    expect(existsSync(join(process.cwd(), "src/app/platform/page.tsx"))).toBe(false);
    expect(existsSync(join(process.cwd(), "src/app/platform/client.tsx"))).toBe(false);
    expect(existsSync(join(process.cwd(), "src/lib/platform-i18n.ts"))).toBe(false);
    expect(existsSync(join(process.cwd(), "src/components/platform-thumbnails.tsx"))).toBe(false);
    expect(urls).not.toContain("https://qorpera.com/platform");
  });

  test("uses broad homepage search metadata", () => {
    const serialized = JSON.stringify(homeMetadata);

    expect(homeMetadata.title).toEqual({
      absolute: "Qorpera — AI workforce integration for company operations",
    });
    expect(homeMetadata.openGraph?.title).toBe(
      "Qorpera — AI workforce integration for company operations"
    );
    expect(serialized).not.toContain("growing businesses");
  });

  test("publishes a crawlable PNG favicon for search engines", () => {
    const manifestConfig = manifest();
    const layoutSource = readFileSync(join(process.cwd(), "src/app/layout.tsx"), "utf8");

    expect(layoutSource).toContain('url: "/icon", sizes: "96x96", type: "image/png"');
    expect(layoutSource).toContain('shortcut: "/icon"');
    expect(layoutSource).not.toContain("qorpera-mark-light.svg");
    expect(manifestConfig.icons).toEqual(
      expect.arrayContaining([{ src: "/icon", sizes: "96x96", type: "image/png" }])
    );
    expect(existsSync(join(process.cwd(), "src/app/icon.tsx"))).toBe(true);
  });

  test("redirects retired product pages to their new product routes", async () => {
    const redirects = await nextConfig.redirects?.();
    const urls = sitemap().map((entry) => entry.url);

    expect(redirects).toContainEqual({
      source: "/atlas",
      destination: "/cloud",
      permanent: true,
    });
    expect(redirects).toContainEqual({
      source: "/work",
      destination: "/desktop",
      permanent: true,
    });
    expect(existsSync(join(process.cwd(), "src/app/atlas/page.tsx"))).toBe(false);
    expect(urls).not.toContain("https://qorpera.com/atlas");
    expect(urls).not.toContain("https://qorpera.com/work");
  });

  test("uses branded product metadata for Cloud and Desktop", () => {
    expect(cloudMetadata.title).toEqual({
      absolute: "Qorpera Cloud | AI company context platform",
    });
    expect(cloudMetadata.alternates).toEqual({ canonical: "/cloud" });
    expect(desktopMetadata.title).toEqual({
      absolute: "Qorpera Desktop | Supervised AI execution for operations",
    });
    expect(desktopMetadata.alternates).toEqual({ canonical: "/desktop" });
  });

  test("uses self-canonicals for core indexable landing pages", () => {
    expect(homeMetadata.alternates).toEqual({ canonical: "/" });
    expect(aiCheckMetadata.alternates).toEqual({ canonical: "/ai-check" });
    expect(useCasesMetadata.alternates).toEqual({ canonical: "/use-cases" });
    expect(dataHostingMetadata.alternates).toEqual({ canonical: "/data-hosting" });
  });

  test("publishes commercial SEO landing pages with crawl metadata", () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(urls).toContain("https://qorpera.com/ai-workforce-integration");
    expect(urls).toContain("https://qorpera.com/company-context-for-ai");
    expect(urls).toContain("https://qorpera.com/supervised-ai-execution");

    expect(aiWorkforceIntegrationMetadata.title).toEqual({
      absolute: "AI workforce integration | Qorpera",
    });
    expect(aiWorkforceIntegrationMetadata.alternates).toEqual({
      canonical: "/ai-workforce-integration",
    });

    expect(companyContextMetadata.title).toEqual({
      absolute: "Company context for AI | Qorpera",
    });
    expect(companyContextMetadata.alternates).toEqual({
      canonical: "/company-context-for-ai",
    });

    expect(supervisedExecutionMetadata.title).toEqual({
      absolute: "Supervised AI execution | Qorpera Desktop",
    });
    expect(supervisedExecutionMetadata.alternates).toEqual({
      canonical: "/supervised-ai-execution",
    });
  });

  test("publishes the Learn FAQ search page with crawl metadata", () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(urls).toContain("https://qorpera.com/learn/faq");
    expect(faqMetadata.title).toEqual({
      absolute: "Qorpera FAQ | Find the right page",
    });
    expect(faqMetadata.alternates).toEqual({ canonical: "/learn/faq" });
  });

  test("keeps coming-soon articles out of the index and sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(urls).not.toContain("https://qorpera.com/blog/working-with-ai");
    expect(urls).not.toContain(
      "https://qorpera.com/blog/economics-of-ai-supervised-enterprises"
    );
    expect(workingWithAiMetadata.robots).toEqual({ index: false, follow: false });
    expect(economicsMetadata.robots).toEqual({ index: false, follow: false });
  });
});
