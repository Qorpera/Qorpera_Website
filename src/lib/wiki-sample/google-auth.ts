import crypto from "crypto";

/* ──────────────────────────────────────────────────────────────
   Google OAuth — minimal client using raw fetch.

   No googleapis SDK (too large and unnecessary for our read-only,
   one-shot ingestion). Handles three things:

     1. Build the consent URL the user redirects to.
     2. Sign + verify the state parameter (carries jobToken through
        the Google redirect without trusting the query string).
     3. Exchange the auth code for access + refresh tokens.
     4. Fetch the user's profile (email, name) via userinfo.

   Tokens are encrypted before storage. See encryption helpers at
   the bottom of this file. Refresh flow isn't needed for the sample
   use case — we use the tokens within minutes of issuance and then
   throw them away.
   ────────────────────────────────────────────────────────────── */

const GOOGLE_OAUTH_AUTHORIZE = "https://accounts.google.com/o/oauth2/v2/auth";
const GOOGLE_OAUTH_TOKEN = "https://oauth2.googleapis.com/token";
const GOOGLE_USERINFO = "https://openidconnect.googleapis.com/v1/userinfo";

// Read-only scopes only. Matches the spec — no write access, no calendar edit.
export const GOOGLE_SCOPES = [
  "openid",
  "email",
  "profile",
  "https://www.googleapis.com/auth/drive.readonly",
  "https://www.googleapis.com/auth/gmail.readonly",
  "https://www.googleapis.com/auth/calendar.readonly",
].join(" ");

/* ── State signing ────────────────────────────────────────── */

export type Provider = "google" | "microsoft";

/**
 * State format: base64url(payloadJSON).base64url(hmac).
 * Payload carries job token + mode + provider + timestamp. HMAC keyed
 * on APP_SECRET prevents tampering. Provider is threaded through so
 * the single /callback route can dispatch to the right provider handler.
 */
export function signState(payload: {
  jobToken: string;
  mode: "company" | "team" | "self";
  provider: Provider;
}): string {
  const secret = getAppSecret();
  const full = { ...payload, ts: Date.now() };
  const body = b64url(JSON.stringify(full));
  const mac = b64url(crypto.createHmac("sha256", secret).update(body).digest());
  return `${body}.${mac}`;
}

export interface VerifiedState {
  jobToken: string;
  mode: "company" | "team" | "self";
  provider: Provider;
  ts: number;
}

export function verifyState(state: string, maxAgeMs = 10 * 60 * 1000): VerifiedState | null {
  const parts = state.split(".");
  if (parts.length !== 2) return null;
  const [body, mac] = parts;
  const secret = getAppSecret();
  const expectedMac = b64url(crypto.createHmac("sha256", secret).update(body).digest());
  if (!timingSafeEqualStrings(mac, expectedMac)) return null;
  try {
    const decoded = JSON.parse(Buffer.from(body, "base64url").toString("utf-8"));
    if (!decoded.jobToken || !decoded.mode || !decoded.ts) return null;
    if (Date.now() - Number(decoded.ts) > maxAgeMs) return null;
    // provider defaults to "google" for backward compat with any unsigned-before states
    const provider: Provider = decoded.provider === "microsoft" ? "microsoft" : "google";
    return {
      jobToken: String(decoded.jobToken),
      mode: decoded.mode as VerifiedState["mode"],
      provider,
      ts: Number(decoded.ts),
    };
  } catch {
    return null;
  }
}

/* ── Authorize URL ────────────────────────────────────────── */

export function buildAuthorizeUrl(state: string): string {
  const clientId = requireEnv("GOOGLE_CLIENT_ID");
  const redirectUri = requireEnv("GOOGLE_REDIRECT_URI");
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: GOOGLE_SCOPES,
    access_type: "online",
    include_granted_scopes: "true",
    prompt: "consent",
    state,
  });
  return `${GOOGLE_OAUTH_AUTHORIZE}?${params.toString()}`;
}

/* ── Token exchange ───────────────────────────────────────── */

export interface GoogleTokenBundle {
  accessToken: string;
  /** Refresh token is requested but not always returned (only on `prompt=consent` + offline access). */
  refreshToken?: string;
  expiresAt: number; // ms epoch
  scope: string;
  tokenType: string;
}

export async function exchangeCodeForTokens(code: string): Promise<GoogleTokenBundle> {
  const clientId = requireEnv("GOOGLE_CLIENT_ID");
  const clientSecret = requireEnv("GOOGLE_CLIENT_SECRET");
  const redirectUri = requireEnv("GOOGLE_REDIRECT_URI");

  const res = await fetch(GOOGLE_OAUTH_TOKEN, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }).toString(),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Google token exchange ${res.status}: ${text.slice(0, 200)}`);
  }
  const data = await res.json();
  return {
    accessToken: String(data.access_token),
    refreshToken: data.refresh_token ? String(data.refresh_token) : undefined,
    expiresAt: Date.now() + (Number(data.expires_in ?? 3600) - 60) * 1000,
    scope: String(data.scope ?? ""),
    tokenType: String(data.token_type ?? "Bearer"),
  };
}

/* ── User info (for ReaderContext) ────────────────────────── */

export interface GoogleUserInfo {
  email: string;
  name?: string;
}

export async function fetchUserInfo(accessToken: string): Promise<GoogleUserInfo> {
  const res = await fetch(GOOGLE_USERINFO, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Google userinfo ${res.status}: ${text.slice(0, 200)}`);
  }
  const data = await res.json();
  if (!data.email) throw new Error("Google userinfo returned no email");
  return {
    email: String(data.email),
    name: data.name ? String(data.name) : undefined,
  };
}

/* ── Encryption at rest (for tokens kept briefly) ─────────── */

/**
 * AES-256-GCM. The ENCRYPTION_KEY env var is a 32-byte (64 hex char) string.
 * Returns "iv.tag.ciphertext" all base64url. Tokens are only held in memory
 * for the duration of one sample run but if/when Neon persists them we want
 * them encrypted on disk.
 */
export function encryptToken(plaintext: string): string {
  const key = getEncryptionKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const ct = Buffer.concat([cipher.update(plaintext, "utf-8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${b64url(iv)}.${b64url(tag)}.${b64url(ct)}`;
}

export function decryptToken(envelope: string): string {
  const key = getEncryptionKey();
  const [ivB, tagB, ctB] = envelope.split(".");
  if (!ivB || !tagB || !ctB) throw new Error("Invalid token envelope");
  const iv = Buffer.from(ivB, "base64url");
  const tag = Buffer.from(tagB, "base64url");
  const ct = Buffer.from(ctB, "base64url");
  const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(tag);
  const pt = Buffer.concat([decipher.update(ct), decipher.final()]);
  return pt.toString("utf-8");
}

/* ── Helpers ──────────────────────────────────────────────── */

function b64url(buf: Buffer | string): string {
  const b = typeof buf === "string" ? Buffer.from(buf, "utf-8") : buf;
  return b.toString("base64url");
}

function timingSafeEqualStrings(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
}

function getAppSecret(): string {
  const v = process.env.APP_SECRET || process.env.ENCRYPTION_KEY;
  if (!v) throw new Error("APP_SECRET (or ENCRYPTION_KEY) must be set");
  return v;
}

function getEncryptionKey(): Buffer {
  const v = requireEnv("ENCRYPTION_KEY");
  // Accept hex (64 chars) or base64 (44 chars). Derive 32 bytes.
  if (/^[0-9a-fA-F]{64}$/.test(v)) return Buffer.from(v, "hex");
  // Otherwise hash to 32 bytes — convenient if the user sets a passphrase
  return crypto.createHash("sha256").update(v).digest();
}

function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var ${name}`);
  return v;
}
