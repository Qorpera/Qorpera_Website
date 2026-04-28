import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://qorpera.com";
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/about",
          "/atlas",
          "/work",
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
