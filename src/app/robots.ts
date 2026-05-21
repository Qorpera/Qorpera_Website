import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/about",
          "/cloud",
          "/desktop",
          "/data-hosting",
          "/use-cases",
          "/signup",
          "/learn/tutorials",
          "/documents",
          "/research",
          "/news",
          "/blog",
        ],
        disallow: [
          "/_next/static/media/",
          "/api/",
          "/settings",
          "/agents",
          "/projects",
          "/inbox",
          "/metrics",
          "/onboarding",
          "/profile",
          "/results",
          "/business-logs",
          "/company-soul",
          "/optimizer",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
