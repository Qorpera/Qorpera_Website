import crypto from "crypto";
import { NextResponse } from "next/server";

const DEFAULT_JSON_LIMIT_BYTES = 32 * 1024;

export class ApiRequestError extends Error {
  constructor(
    public readonly code: string,
    public readonly status = 400
  ) {
    super(code);
  }
}

function applyNoStoreHeaders(headers: Headers): Headers {
  if (!headers.has("Cache-Control")) {
    headers.set("Cache-Control", "no-store");
  }
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return headers;
}

export function apiJson<T>(body: T, init: ResponseInit = {}): NextResponse<T> {
  const headers = applyNoStoreHeaders(new Headers(init.headers));
  return NextResponse.json(body, { ...init, headers });
}

export function noStoreRedirect(url: URL): NextResponse {
  const response = NextResponse.redirect(url);
  applyNoStoreHeaders(response.headers);
  response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}

export async function readJsonBody<T>(
  request: Request,
  maxBytes = DEFAULT_JSON_LIMIT_BYTES
): Promise<T> {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    throw new ApiRequestError("unsupported_media_type", 415);
  }

  const declaredLength = request.headers.get("content-length");
  if (declaredLength) {
    const length = Number(declaredLength);
    if (Number.isFinite(length) && length > maxBytes) {
      throw new ApiRequestError("payload_too_large", 413);
    }
  }

  const text = await request.text();
  if (new TextEncoder().encode(text).byteLength > maxBytes) {
    throw new ApiRequestError("payload_too_large", 413);
  }
  if (!text.trim()) {
    throw new ApiRequestError("invalid_json", 400);
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new ApiRequestError("invalid_json", 400);
  }
}

export function fieldString(value: unknown, maxLength: number): string {
  return String(value ?? "").trim().slice(0, maxLength);
}

export function boundedNumber(value: unknown, min: number, max: number): number {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function getActionSecret(): string {
  const secret = process.env.APP_SECRET || process.env.ENCRYPTION_KEY;
  if (!secret) throw new Error("APP_SECRET or ENCRYPTION_KEY is required");
  return secret;
}

export function actionSubject(value: string): string {
  return crypto
    .createHash("sha256")
    .update(value.trim().toLowerCase())
    .digest("base64url");
}

export function signActionToken(payload: Record<string, unknown>): string {
  const body = Buffer.from(
    JSON.stringify({
      ...payload,
      issuedAt: Date.now(),
      nonce: crypto.randomUUID(),
    })
  ).toString("base64url");
  const mac = crypto
    .createHmac("sha256", getActionSecret())
    .update(body)
    .digest("base64url");
  return `${body}.${mac}`;
}

export function verifyActionToken(
  token: unknown,
  expected: { action: string; maxAgeMs: number; subject?: string }
): Record<string, unknown> | null {
  if (typeof token !== "string" || !token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [body, mac] = parts;
  const expectedMac = crypto
    .createHmac("sha256", getActionSecret())
    .update(body)
    .digest("base64url");
  if (mac.length !== expectedMac.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(expectedMac))) return null;

  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf-8")) as Record<
      string,
      unknown
    >;
    if (payload.action !== expected.action) return null;
    if (expected.subject && payload.subject !== expected.subject) return null;
    const issuedAt = Number(payload.issuedAt);
    if (!Number.isFinite(issuedAt) || Date.now() - issuedAt > expected.maxAgeMs) return null;
    if (issuedAt - Date.now() > 30_000) return null;
    return payload;
  } catch {
    return null;
  }
}

export function maskEmail(email: string): string {
  const [local = "", domain = ""] = email.trim().toLowerCase().split("@");
  if (!local || !domain) return "";
  const head = local.slice(0, Math.min(2, local.length));
  return `${head}${local.length > 2 ? "***" : "*"}@${domain}`;
}
