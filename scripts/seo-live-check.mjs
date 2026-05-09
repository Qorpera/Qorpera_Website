import process from "node:process";

const SITE_URL = normalizeOrigin(process.env.SEO_SITE_URL || "https://qorpera.com");
const WORK_URL = normalizeOrigin(process.env.SEO_WORK_URL || "https://work.qorpera.com");
const ATLAS_URL = normalizeOrigin(process.env.SEO_ATLAS_URL || "https://atlas.qorpera.com");

const INDEXABLE_PATHS = [
  "/",
  "/atlas",
  "/work",
  "/ai-workforce-integration",
  "/company-context-for-ai",
  "/supervised-ai-execution",
  "/ai-check",
  "/use-cases",
  "/data-hosting",
  "/learn/faq",
  "/blog/Harnesses-for-Knowledge-Work",
];

const SITEMAP_ONLY_PATHS = ["/signup", "/learn/tutorials", "/research", "/news", "/terms"];

const NOINDEX_PATHS = [
  "/blog/working-with-ai",
  "/blog/economics-of-ai-supervised-enterprises",
];

const failures = [];

function normalizeOrigin(value) {
  return value.trim().replace(/\/+$/, "");
}

function absolute(origin, path) {
  return `${origin}${path === "/" ? "" : path}`;
}

function record(ok, message, detail = "") {
  const prefix = ok ? "PASS" : "FAIL";
  const output = `${prefix} ${message}${detail ? ` (${detail})` : ""}`;
  if (ok) {
    console.log(output);
  } else {
    failures.push(output);
    console.error(output);
  }
}

function hasMetaRobotsNoindex(html) {
  return /<meta(?=[^>]*name=["']robots["'])(?=[^>]*content=["'][^"']*noindex)/i.test(html);
}

function hasCanonical(html, expectedUrl) {
  const escaped = expectedUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`<link(?=[^>]*rel=["']canonical["'])(?=[^>]*href=["']${escaped}["'])`, "i").test(html);
}

async function fetchText(url, options = {}) {
  const res = await fetch(url, {
    redirect: options.redirect || "follow",
    headers: {
      "user-agent": "Qorpera SEO live check (+https://qorpera.com)",
      accept: options.accept || "text/html,application/xml,text/plain;q=0.9,*/*;q=0.8",
    },
  });
  const text = await res.text();
  return { res, text };
}

async function checkSitemap() {
  const sitemapUrl = `${SITE_URL}/sitemap.xml`;
  const { res, text } = await fetchText(sitemapUrl, { accept: "application/xml,text/xml,*/*" });
  record(res.ok, "sitemap is reachable", `${sitemapUrl} status ${res.status}`);
  if (!res.ok) {
    return;
  }

  for (const path of [...INDEXABLE_PATHS, ...SITEMAP_ONLY_PATHS]) {
    record(text.includes(absolute(SITE_URL, path)), `sitemap includes ${path}`);
  }

  for (const path of NOINDEX_PATHS) {
    record(!text.includes(absolute(SITE_URL, path)), `sitemap excludes noindex page ${path}`);
  }
}

async function checkIndexablePages() {
  for (const path of INDEXABLE_PATHS) {
    const expectedUrl = absolute(SITE_URL, path);
    const { res, text } = await fetchText(expectedUrl);
    const html = text.slice(0, 200_000);
    record(res.ok, `indexable page responds ${path}`, `status ${res.status}`);
    if (!res.ok) {
      continue;
    }
    record(!hasMetaRobotsNoindex(html), `indexable page is not meta-noindexed ${path}`);
    record(hasCanonical(html, expectedUrl), `indexable page has self-canonical ${path}`);
    record(/<title>[^<]+<\/title>/i.test(html), `indexable page has a title ${path}`);
  }
}

async function checkNoindexPages() {
  for (const path of NOINDEX_PATHS) {
    const url = absolute(SITE_URL, path);
    const { res, text } = await fetchText(url);
    const xRobots = res.headers.get("x-robots-tag") || "";
    const noindexed = hasMetaRobotsNoindex(text) || xRobots.toLowerCase().includes("noindex");
    record(res.ok, `placeholder page still resolves for users ${path}`, `status ${res.status}`);
    record(noindexed, `placeholder page is noindexed ${path}`);
  }
}

async function checkAppHost(name, origin) {
  const robotsUrl = `${origin}/robots.txt`;
  const robots = await fetchText(robotsUrl, { accept: "text/plain,*/*", redirect: "manual" });
  record(robots.res.ok, `${name} robots.txt is reachable`, `${robotsUrl} status ${robots.res.status}`);
  record(/user-agent:\s*\*/i.test(robots.text), `${name} robots.txt targets all crawlers`);
  record(/disallow:\s*\//i.test(robots.text), `${name} robots.txt disallows app crawling`);

  for (const path of ["/", "/login"]) {
    const { res } = await fetchText(`${origin}${path}`, { redirect: "manual" });
    const xRobots = res.headers.get("x-robots-tag") || "";
    record(
      xRobots.toLowerCase().includes("noindex") && xRobots.toLowerCase().includes("nofollow"),
      `${name} sends X-Robots-Tag on ${path}`,
      xRobots || "missing"
    );
  }
}

async function main() {
  console.log(`Checking website: ${SITE_URL}`);
  await checkSitemap();
  await checkIndexablePages();
  await checkNoindexPages();

  console.log(`\nChecking app hosts: ${WORK_URL}, ${ATLAS_URL}`);
  await checkAppHost("Work", WORK_URL);
  await checkAppHost("Atlas", ATLAS_URL);

  if (failures.length > 0) {
    console.error(`\nSEO live check failed: ${failures.length} issue(s).`);
    process.exitCode = 1;
    return;
  }

  console.log("\nSEO live check passed.");
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
