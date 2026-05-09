import { describe, expect, test } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { metadata as atlasMetadata } from "@/app/atlas/page";
import { metadata as workMetadata } from "@/app/work/page";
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
    expect(entries[1]?.url).toBe("https://qorpera.com/atlas");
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

  test("uses branded product metadata for Atlas and Work", () => {
    expect(atlasMetadata.title).toEqual({
      absolute: "Atlas by Qorpera | AI company context platform",
    });
    expect(atlasMetadata.alternates).toEqual({ canonical: "/atlas" });

    expect(workMetadata.title).toEqual({
      absolute: "Work by Qorpera | Supervised AI execution for operations",
    });
    expect(workMetadata.alternates).toEqual({ canonical: "/work" });
  });
});
