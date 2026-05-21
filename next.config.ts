import type { NextConfig } from "next";

const isDevelopment = process.env.NODE_ENV === "development";
const phonePreviewFramesEnabled =
  isDevelopment || process.env.ENABLE_PHONE_PREVIEW === "true";

const nextConfig: NextConfig = {
  output: "standalone",
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.qorpera.com" }],
        destination: "https://qorpera.com/:path*",
        permanent: true,
      },
      {
        source: "/blog/llm-agent-architecture",
        destination: "/blog/Harnesses-for-Knowledge-Work",
        permanent: true,
      },
      {
        source: "/platform",
        destination: "/desktop",
        permanent: true,
      },
      {
        source: "/atlas",
        destination: "/cloud",
        permanent: true,
      },
      {
        source: "/work",
        destination: "/desktop",
        permanent: true,
      },
    ];
  },
  async headers() {
    const globalHeaders = [
      { key: "X-Frame-Options", value: phonePreviewFramesEnabled ? "SAMEORIGIN" : "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      {
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
      },
      {
        key: "Content-Security-Policy",
        value: [
          "default-src 'self'",
          `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""} https://challenges.cloudflare.com`,
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: blob: https:",
          "font-src 'self'",
          "media-src 'self' data: blob: https://videoencodingpublic-hgeaeyeba8gycee3.b01.azurefd.net",
          `connect-src 'self'${isDevelopment ? " ws://localhost:* ws://127.0.0.1:*" : ""}`,
          phonePreviewFramesEnabled ? "frame-src 'self' https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com" : "frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com",
          phonePreviewFramesEnabled ? "frame-ancestors 'self'" : "frame-ancestors 'none'",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self'",
        ].join("; "),
      },
    ];

    return [
      {
        source: "/(.*)",
        headers: globalHeaders,
      },
      {
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      {
        source: "/ai-check/wiki-sample",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      {
        source: "/ai-check/wiki-sample/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
    ];
  },
};

export default nextConfig;
