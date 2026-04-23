import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { runPipeline } from "@/lib/wiki-sample/runner";
import { ingestGoogle } from "@/lib/wiki-sample/google-ingest";
import { ingestMicrosoft } from "@/lib/wiki-sample/microsoft-ingest";
import { decryptToken } from "@/lib/wiki-sample/google-auth";
import { getJob, updateJob, setStatus } from "@/lib/wiki-sample/storage";
import type { ReaderContext } from "@/lib/wiki-sample/types";
import type { Provider } from "@/lib/wiki-sample/google-auth";

/* ──────────────────────────────────────────────────────────────
   /api/wiki-sample/process

   Long-running endpoint that owns the actual pipeline execution.
   Decoupled from /callback so the OAuth response can redirect the
   user immediately — /process runs on its own function lifetime.

   Vercel Pro's fluid-compute route limit is 900s (15 min). We set
   maxDuration accordingly; real runs should land in 5–10 min.

   Authentication: HMAC-signed payload carrying { jobToken, provider,
   encryptedAccessToken, mode }. Signature keyed on APP_SECRET so only
   our own /callback can trigger this route. No public exposure.
   ────────────────────────────────────────────────────────────── */

export const maxDuration = 900; // Vercel: run up to 15 minutes
export const dynamic = "force-dynamic";

interface ProcessPayload {
  jobToken: string;
  provider: Provider;
  mode: "company" | "team" | "self";
  /** AES-256-GCM envelope from encryptToken(). */
  encryptedAccessToken: string;
  /** Unix ms — reject payloads older than ~2 min to bound replay window. */
  issuedAt: number;
}

function getAppSecret(): string {
  const v = process.env.APP_SECRET || process.env.ENCRYPTION_KEY;
  if (!v) throw new Error("APP_SECRET (or ENCRYPTION_KEY) must be set");
  return v;
}

function signPayload(payload: ProcessPayload): string {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const mac = crypto
    .createHmac("sha256", getAppSecret())
    .update(body)
    .digest()
    .toString("base64url");
  return `${body}.${mac}`;
}

/** Exported so /callback can construct a signed message without duplicating the format. */
export function signProcessMessage(payload: Omit<ProcessPayload, "issuedAt">): string {
  return signPayload({ ...payload, issuedAt: Date.now() });
}

function verifyMessage(message: string, maxAgeMs = 2 * 60 * 1000): ProcessPayload | null {
  const parts = message.split(".");
  if (parts.length !== 2) return null;
  const [body, mac] = parts;
  const expected = crypto
    .createHmac("sha256", getAppSecret())
    .update(body)
    .digest()
    .toString("base64url");
  if (mac.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(expected))) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf-8")) as ProcessPayload;
    if (!payload.jobToken || !payload.provider || !payload.encryptedAccessToken) return null;
    if (Date.now() - Number(payload.issuedAt) > maxAgeMs) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const signed = request.headers.get("x-wiki-sample-message");
  if (!signed) {
    return NextResponse.json({ ok: false, error: "missing_message" }, { status: 400 });
  }
  const payload = verifyMessage(signed);
  if (!payload) {
    return NextResponse.json({ ok: false, error: "bad_message" }, { status: 403 });
  }

  const job = await getJob(payload.jobToken);
  if (!job) {
    return NextResponse.json({ ok: false, error: "no_job" }, { status: 404 });
  }
  if (!job.readerContext) {
    await setStatus(payload.jobToken, "failed");
    return NextResponse.json({ ok: false, error: "no_reader_context" }, { status: 400 });
  }

  // Respond early — the actual pipeline runs in the remainder of this function's
  // lifetime. We intentionally don't await in the response cycle so the caller
  // (/callback) doesn't need to block. On Vercel, the function keeps running
  // until maxDuration or the pipeline completes.
  const accessToken = decryptToken(payload.encryptedAccessToken);

  // Fire the pipeline, but capture any sync errors before returning the response
  // so we surface them in logs. The pipeline itself handles its own failures.
  const task = (async () => {
    try {
      const readerContext: ReaderContext = job.readerContext!;
      const items =
        payload.provider === "microsoft"
          ? await ingestMicrosoft(accessToken, readerContext, {
              onProgress: (_phase, done, total) => {
                updateJob(payload.jobToken, { itemsSeen: done, itemsTotal: total }).catch(() => {});
              },
            })
          : await ingestGoogle(accessToken, readerContext, {
              onProgress: (_phase, done, total) => {
                updateJob(payload.jobToken, { itemsSeen: done, itemsTotal: total }).catch(() => {});
              },
            });

      await runPipeline({
        token: payload.jobToken,
        items,
        readerContext,
        mode: payload.mode,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[wiki-sample/process] pipeline failed: ${msg}`);
      await updateJob(payload.jobToken, { error: msg });
      await setStatus(payload.jobToken, "failed");
    }
  })();

  // We want the HTTP response to return BEFORE the pipeline finishes so the
  // HTTP client (our own /callback) doesn't wait 10 minutes. But the function
  // runtime needs to stay alive — that's what `maxDuration` and Next.js' runtime
  // lifecycle provide. To ensure the task keeps running, we attach it via
  // waitUntil when available (Vercel). In local dev, promises awaited by the
  // route handler keep the process alive naturally.
  //
  // `after()` is Next.js 16's scheduler for post-response work and is the
  // supported way to do this. We use a soft fallback if it isn't available.
  try {
    const { after } = await import("next/server");
    if (typeof after === "function") {
      after(task);
    } else {
      // Node keeps the function alive as long as promises are pending.
      void task;
    }
  } catch {
    void task;
  }

  return NextResponse.json({ ok: true, token: payload.jobToken });
}
