/* ──────────────────────────────────────────────────────────────
   Microsoft OAuth — minimal client using raw fetch.

   Uses the `common` tenant endpoint so both personal Microsoft
   accounts (MSA) and work/school accounts (AAD) can sign in with
   the same consent URL. Read-only Graph scopes only.

   State signing + AES-GCM encryption are shared with google-auth —
   imported from there to avoid duplication.
   ────────────────────────────────────────────────────────────── */

const MS_OAUTH_AUTHORIZE = "https://login.microsoftonline.com/common/oauth2/v2.0/authorize";
const MS_OAUTH_TOKEN = "https://login.microsoftonline.com/common/oauth2/v2.0/token";
const MS_GRAPH_ME = "https://graph.microsoft.com/v1.0/me";

// Scopes requested on the consent screen. `offline_access` is required to
// get a refresh token back; we don't use refresh right now but including it
// means future longer-lived runs don't need a second consent.
export const MS_SCOPES = [
  "openid",
  "profile",
  "email",
  "offline_access",
  "User.Read",
  "Mail.Read",
  "Files.Read",
  "Calendars.Read",
].join(" ");

/* ── Authorize URL ────────────────────────────────────────── */

export function buildMicrosoftAuthorizeUrl(state: string): string {
  const clientId = requireEnv("MS_CLIENT_ID");
  const redirectUri = requireEnv("MS_REDIRECT_URI");
  const params = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: redirectUri,
    response_mode: "query",
    scope: MS_SCOPES,
    prompt: "select_account",
    state,
  });
  return `${MS_OAUTH_AUTHORIZE}?${params.toString()}`;
}

/* ── Token exchange ───────────────────────────────────────── */

export interface MicrosoftTokenBundle {
  accessToken: string;
  refreshToken?: string;
  expiresAt: number;
  scope: string;
  tokenType: string;
}

export async function exchangeMicrosoftCodeForTokens(
  code: string
): Promise<MicrosoftTokenBundle> {
  const clientId = requireEnv("MS_CLIENT_ID");
  const clientSecret = requireEnv("MS_CLIENT_SECRET");
  const redirectUri = requireEnv("MS_REDIRECT_URI");

  const res = await fetch(MS_OAUTH_TOKEN, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
      scope: MS_SCOPES,
    }).toString(),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Microsoft token exchange ${res.status}: ${text.slice(0, 200)}`);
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

export interface MicrosoftUserInfo {
  email: string;
  name?: string;
}

export async function fetchMicrosoftUserInfo(
  accessToken: string
): Promise<MicrosoftUserInfo> {
  const res = await fetch(MS_GRAPH_ME, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Microsoft /me ${res.status}: ${text.slice(0, 200)}`);
  }
  const data = await res.json();
  // Graph returns `mail` for mailbox users; `userPrincipalName` is a fallback.
  const email = (data.mail || data.userPrincipalName || "").toString().trim();
  if (!email) throw new Error("Microsoft /me returned no email");
  return {
    email,
    name: data.displayName ? String(data.displayName) : undefined,
  };
}

/* ── Helpers ──────────────────────────────────────────────── */

function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var ${name}`);
  return v;
}
