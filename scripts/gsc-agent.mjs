import { createSign } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import process from "node:process";

const DEFAULT_KEY_PATH = path.join(process.cwd(), ".secrets", "gsc-service-account.json");
const DEFAULT_OAUTH_CLIENT_PATH = path.join(process.cwd(), ".secrets", "gsc-oauth-client.json");
const DEFAULT_OAUTH_TOKEN_PATH = path.join(process.cwd(), ".secrets", "gsc-oauth-token.json");
const PROPERTY = process.env.GSC_SITE_URL || "sc-domain:qorpera.com";
const KEY_PATH = process.env.GSC_SERVICE_ACCOUNT_JSON || DEFAULT_KEY_PATH;
const OAUTH_CLIENT_PATH = process.env.GSC_OAUTH_CLIENT_JSON || DEFAULT_OAUTH_CLIENT_PATH;
const OAUTH_TOKEN_PATH = process.env.GSC_OAUTH_TOKEN_JSON || DEFAULT_OAUTH_TOKEN_PATH;
const SCOPES = ["https://www.googleapis.com/auth/webmasters"];
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const API_ROOT = "https://searchconsole.googleapis.com/webmasters/v3";
const INSPECTION_ROOT = "https://searchconsole.googleapis.com/v1";
const INTENDED_NOINDEX_HOSTS = new Set(["work.qorpera.com", "atlas.qorpera.com"]);
const INTENDED_NOINDEX_PATHS = new Set([
  "/blog/working-with-ai",
  "/blog/economics-of-ai-supervised-enterprises",
]);

function base64url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function loadServiceAccount() {
  const raw = await readFile(KEY_PATH, "utf8");
  const account = JSON.parse(raw);
  if (!account.client_email || !account.private_key) {
    throw new Error("Service account JSON is missing client_email or private_key");
  }
  return account;
}

async function loadOAuthClient() {
  const raw = await readFile(OAUTH_CLIENT_PATH, "utf8");
  const parsed = JSON.parse(raw);
  const client = parsed.installed || parsed.web || parsed;
  if (!client.client_id || !client.client_secret) {
    throw new Error("OAuth client JSON is missing client_id or client_secret");
  }
  return client;
}

async function getAccessToken(account) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "RS256", typ: "JWT" };
  const claim = {
    iss: account.client_email,
    scope: SCOPES.join(" "),
    aud: TOKEN_URL,
    exp: now + 3600,
    iat: now,
  };
  const unsigned = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(claim))}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(account.private_key);
  const assertion = `${unsigned}.${base64url(signature)}`;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`OAuth token failed: ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

async function getOAuthToken(client) {
  try {
    const raw = await readFile(OAUTH_TOKEN_PATH, "utf8");
    const saved = JSON.parse(raw);
    if (saved.access_token && saved.expires_at && saved.expires_at > Date.now() + 60_000) {
      return saved.access_token;
    }
    if (!saved.refresh_token) {
      throw new Error("Saved OAuth token has no refresh_token");
    }
    const refreshed = await refreshOAuthToken(client, saved.refresh_token);
    await writeToken(refreshed, saved.refresh_token);
    return refreshed.access_token;
  } catch {
    return startOAuthFlow(client);
  }
}

async function refreshOAuthToken(client, refreshToken) {
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: client.client_id,
      client_secret: client.client_secret,
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`OAuth refresh failed: ${JSON.stringify(data)}`);
  }
  return data;
}

async function writeToken(token, existingRefreshToken) {
  const { mkdir, writeFile } = await import("node:fs/promises");
  const refreshToken = token.refresh_token || existingRefreshToken;
  const saved = {
    access_token: token.access_token,
    refresh_token: refreshToken,
    expires_at: Date.now() + Number(token.expires_in || 3600) * 1000,
    scope: token.scope,
    token_type: token.token_type,
  };
  await mkdir(path.dirname(OAUTH_TOKEN_PATH), { recursive: true });
  await writeFile(OAUTH_TOKEN_PATH, JSON.stringify(saved, null, 2), "utf8");
}

async function startOAuthFlow(client) {
  const state = Math.random().toString(36).slice(2);
  let redirectUri = "";
  let server;
  const codePromise = new Promise((resolve, reject) => {
    server = createServer((req, res) => {
      try {
        const url = new URL(req.url || "/", redirectUri);
        if (url.pathname !== "/oauth2callback") {
          res.writeHead(404);
          res.end("Not found");
          return;
        }
        if (url.searchParams.get("state") !== state) {
          throw new Error("OAuth state mismatch");
        }
        const error = url.searchParams.get("error");
        if (error) {
          throw new Error(`OAuth error: ${error}`);
        }
        const code = url.searchParams.get("code");
        if (!code) {
          throw new Error("OAuth callback did not include a code");
        }
        res.writeHead(200, { "content-type": "text/plain" });
        res.end("Qorpera SEO agent is connected. You can close this tab.");
        server.close();
        resolve(code);
      } catch (err) {
        res.writeHead(400, { "content-type": "text/plain" });
        res.end(err instanceof Error ? err.message : String(err));
        server.close();
        reject(err);
      }
    });
  });

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });

  const address = server.address();
  const port = typeof address === "object" && address ? address.port : 8787;
  redirectUri = `http://127.0.0.1:${port}/oauth2callback`;

  const authUrl = new URL(AUTH_URL);
  authUrl.searchParams.set("client_id", client.client_id);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", SCOPES.join(" "));
  authUrl.searchParams.set("access_type", "offline");
  authUrl.searchParams.set("prompt", "consent");
  authUrl.searchParams.set("state", state);

  console.log("Open this URL to authorize Search Console access:");
  console.log(authUrl.toString());
  const code = await codePromise;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: client.client_id,
      client_secret: client.client_secret,
      code,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
  });
  const token = await res.json();
  if (!res.ok) {
    throw new Error(`OAuth code exchange failed: ${JSON.stringify(token)}`);
  }
  await writeToken(token);
  return token.access_token;
}

async function gscFetch(accessToken, url, init = {}) {
  const res = await fetch(url, {
    ...init,
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${accessToken}`,
      ...(init.headers || {}),
    },
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    throw new Error(`${res.status} ${url}: ${JSON.stringify(data)}`);
  }
  return data;
}

async function listSites(accessToken) {
  return gscFetch(accessToken, `${API_ROOT}/sites`);
}

async function querySearchAnalytics(accessToken) {
  const end = new Date();
  end.setDate(end.getDate() - 3);
  const start = new Date(end);
  start.setDate(start.getDate() - 28);

  return gscFetch(
    accessToken,
    `${API_ROOT}/sites/${encodeURIComponent(PROPERTY)}/searchAnalytics/query`,
    {
      method: "POST",
      body: JSON.stringify({
        startDate: start.toISOString().slice(0, 10),
        endDate: end.toISOString().slice(0, 10),
        dimensions: ["query", "page"],
        rowLimit: 25,
        dataState: "all",
      }),
    }
  );
}

async function listSitemaps(accessToken) {
  return gscFetch(accessToken, `${API_ROOT}/sites/${encodeURIComponent(PROPERTY)}/sitemaps`);
}

async function submitSitemap(accessToken, sitemapUrl) {
  const url = `${API_ROOT}/sites/${encodeURIComponent(PROPERTY)}/sitemaps/${encodeURIComponent(sitemapUrl)}`;
  return gscFetch(accessToken, url, {
    method: "PUT",
    headers: { "content-type": "application/json" },
  });
}

async function deleteSitemap(accessToken, sitemapUrl) {
  const url = `${API_ROOT}/sites/${encodeURIComponent(PROPERTY)}/sitemaps/${encodeURIComponent(sitemapUrl)}`;
  return gscFetch(accessToken, url, {
    method: "DELETE",
    headers: { "content-type": "application/json" },
  });
}

async function inspectUrl(accessToken, inspectionUrl) {
  return gscFetch(accessToken, `${INSPECTION_ROOT}/urlInspection/index:inspect`, {
    method: "POST",
    body: JSON.stringify({
      inspectionUrl,
      siteUrl: PROPERTY,
    }),
  });
}

function shouldStayOutOfIndex(inspectionUrl) {
  try {
    const url = new URL(inspectionUrl);
    return INTENDED_NOINDEX_HOSTS.has(url.hostname) || INTENDED_NOINDEX_PATHS.has(url.pathname);
  } catch {
    return false;
  }
}

async function main() {
  const args = process.argv.slice(2);
  const submitSitemapUrl = args.includes("--submit-sitemap")
    ? args[args.indexOf("--submit-sitemap") + 1] || "https://qorpera.com/sitemap.xml"
    : null;
  const deleteSitemapUrl = args.includes("--delete-sitemap")
    ? args[args.indexOf("--delete-sitemap") + 1] || "https://qorpera.com/sitemap.xml"
    : null;
  const inspectArgs = args.filter(
    (arg, index) =>
      !arg.startsWith("--") &&
      args[index - 1] !== "--submit-sitemap" &&
      args[index - 1] !== "--delete-sitemap"
  );
  const targetUrls =
    inspectArgs.length > 0
      ? inspectArgs
      : [
          "https://qorpera.com/",
          "https://qorpera.com/atlas",
          "https://qorpera.com/work",
          "https://qorpera.com/ai-workforce-integration",
          "https://qorpera.com/company-context-for-ai",
          "https://qorpera.com/supervised-ai-execution",
          "https://qorpera.com/ai-check",
          "https://qorpera.com/use-cases",
          "https://qorpera.com/data-hosting",
          "https://qorpera.com/learn/faq",
          "https://qorpera.com/blog/Harnesses-for-Knowledge-Work",
        ];
  let account = null;
  let accessToken;
  try {
    account = await loadServiceAccount();
    accessToken = await getAccessToken(account);
  } catch (serviceAccountError) {
    const client = await loadOAuthClient();
    accessToken = await getOAuthToken(client);
    console.log(`OAuth client: ${client.client_id}`);
    console.log(
      `Service account skipped: ${
        serviceAccountError instanceof Error ? serviceAccountError.message : String(serviceAccountError)
      }`
    );
  }
  const sites = await listSites(accessToken);
  const hasProperty = (sites.siteEntry || []).some((site) => site.siteUrl === PROPERTY);

  if (account) {
    console.log(`Service account: ${account.client_email}`);
  }
  console.log(`Property: ${PROPERTY}`);
  console.log(`Property visible to API: ${hasProperty ? "yes" : "no"}`);
  if (!hasProperty) {
    console.log("Visible properties:");
    for (const site of sites.siteEntry || []) {
      console.log(`- ${site.siteUrl} (${site.permissionLevel})`);
    }
    process.exitCode = 1;
    return;
  }

  const analytics = await querySearchAnalytics(accessToken);
  console.log(`Search analytics rows: ${analytics.rows?.length ?? 0}`);
  for (const row of analytics.rows?.slice(0, 5) || []) {
    console.log(
      `- ${row.keys?.[0]} -> ${row.keys?.[1]} | clicks=${row.clicks} impressions=${row.impressions} ctr=${row.ctr?.toFixed?.(4)} pos=${row.position?.toFixed?.(1)}`
    );
  }

  if (deleteSitemapUrl) {
    await deleteSitemap(accessToken, deleteSitemapUrl);
    console.log(`Deleted sitemap: ${deleteSitemapUrl}`);
  }

  if (submitSitemapUrl) {
    await submitSitemap(accessToken, submitSitemapUrl);
    console.log(`Submitted sitemap: ${submitSitemapUrl}`);
  }

  const sitemaps = await listSitemaps(accessToken);
  console.log(`Sitemaps: ${sitemaps.sitemap?.length ?? 0}`);
  for (const sitemap of sitemaps.sitemap || []) {
    console.log(
      `- ${sitemap.path} | submitted=${sitemap.lastSubmitted || "unknown"} downloaded=${sitemap.lastDownloaded || "unknown"} errors=${sitemap.errors ?? "unknown"} warnings=${sitemap.warnings ?? "unknown"}`
    );
  }

  for (const targetUrl of targetUrls) {
    const inspection = await inspectUrl(accessToken, targetUrl);
    const indexStatus = inspection.inspectionResult?.indexStatusResult;
    console.log(`\nInspection URL: ${targetUrl}`);
    console.log(`Verdict: ${indexStatus?.verdict || "unknown"}`);
    console.log(`Coverage state: ${indexStatus?.coverageState || "unknown"}`);
    console.log(`Page fetch state: ${indexStatus?.pageFetchState || "unknown"}`);
    console.log(`Robots state: ${indexStatus?.robotsTxtState || "unknown"}`);
    console.log(`Indexing state: ${indexStatus?.indexingState || "unknown"}`);
    console.log(`Last crawl: ${indexStatus?.lastCrawlTime || "unknown"}`);
    console.log(`Crawled as: ${indexStatus?.crawledAs || "unknown"}`);
    console.log(`Google canonical: ${indexStatus?.googleCanonical || "unknown"}`);
    console.log(`User canonical: ${indexStatus?.userCanonical || "unknown"}`);
    console.log(`Sitemaps: ${(indexStatus?.sitemap || []).join(", ") || "none recorded"}`);
    if (shouldStayOutOfIndex(targetUrl)) {
      console.log("Action: no indexing request; keep this URL out of sitemap and search results.");
    } else if (indexStatus?.coverageState?.includes("forbidden")) {
      console.log("Action: test live URL in Search Console and request indexing.");
    } else if (indexStatus?.coverageState === "URL is unknown to Google") {
      console.log("Action: add internal links or request indexing if this page should rank.");
    } else if (indexStatus?.coverageState === "Discovered - currently not indexed") {
      console.log("Action: wait or request indexing if this is a priority page.");
    } else if (indexStatus?.verdict === "PASS") {
      console.log("Action: monitor impressions and CTR.");
    }
  }
}

main().catch((err) => {
  console.error(err.message);
  console.error(`Expected service account key path: ${KEY_PATH}`);
  console.error(`Or OAuth client path: ${OAUTH_CLIENT_PATH}`);
  process.exit(1);
});
