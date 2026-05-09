const DEFAULT_SITE_URL = "https://qorpera.com";

export function getSiteUrl(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_APP_URL?.trim();
  const siteUrl = configuredUrl || DEFAULT_SITE_URL;

  return siteUrl.replace(/\/+$/, "");
}

export function getMetadataBase(): URL {
  return new URL(getSiteUrl());
}
