import { NextRequest, NextResponse, after } from "next/server";
import { getJob, updateJob, setStatus } from "@/lib/wiki-sample/storage";
import {
  exchangeCodeForTokens,
  fetchUserInfo,
  verifyState,
  encryptToken,
} from "@/lib/wiki-sample/google-auth";
import {
  exchangeMicrosoftCodeForTokens,
  fetchMicrosoftUserInfo,
} from "@/lib/wiki-sample/microsoft-auth";
import { signProcessMessage } from "../process/route";
import type { ReaderContext } from "@/lib/wiki-sample/types";

/* ──────────────────────────────────────────────────────────────
   /api/wiki-sample/callback

   Single callback for both Google and Microsoft. Exchanges the code
   for tokens, fetches userinfo to build ReaderContext, then detaches
   the pipeline by POSTing to /api/wiki-sample/process — that endpoint
   owns the long-running execution so this route can redirect the user
   immediately.

   Why detach: on Vercel serverless, a function dies when the response
   returns. Fire-and-forget inside /callback would kill the pipeline.
   /process has maxDuration=900 and handles the actual work on its own
   function lifetime.
   ────────────────────────────────────────────────────────────── */

export async function GET(request: NextRequest): Promise<NextResponse> {
  const sp = request.nextUrl.searchParams;
  const error = sp.get("error");
  const code = sp.get("code");
  const state = sp.get("state");

  if (error) {
    return NextResponse.redirect(
      new URL(`/ai-check?oauth_error=${encodeURIComponent(error)}`, request.url)
    );
  }
  if (!code || !state) {
    return NextResponse.redirect(new URL(`/ai-check?oauth_error=missing_params`, request.url));
  }

  const verified = verifyState(state);
  if (!verified) {
    return NextResponse.redirect(new URL(`/ai-check?oauth_error=bad_state`, request.url));
  }

  const job = await getJob(verified.jobToken);
  if (!job) {
    return NextResponse.redirect(new URL(`/ai-check?oauth_error=no_job`, request.url));
  }

  let accessToken: string;
  let readerEmail: string;
  let readerName: string | undefined;

  try {
    if (verified.provider === "microsoft") {
      const tokens = await exchangeMicrosoftCodeForTokens(code);
      accessToken = tokens.accessToken;
      const info = await fetchMicrosoftUserInfo(accessToken);
      readerEmail = info.email;
      readerName = info.name;
    } else {
      const tokens = await exchangeCodeForTokens(code);
      accessToken = tokens.accessToken;
      const info = await fetchUserInfo(accessToken);
      readerEmail = info.email;
      readerName = info.name;
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`[wiki-sample/callback] ${verified.provider} auth failed: ${msg}`);
    await updateJob(verified.jobToken, { error: `oauth_failed: ${msg}` });
    await setStatus(verified.jobToken, "failed");
    return NextResponse.redirect(
      new URL(`/ai-check/wiki-sample?token=${verified.jobToken}`, request.url)
    );
  }

  const readerDomain = readerEmail.slice(readerEmail.indexOf("@") + 1).toLowerCase();
  const readerContext: ReaderContext = { readerEmail, readerName, readerDomain };
  await updateJob(verified.jobToken, { readerContext });
  await setStatus(verified.jobToken, "ingesting");

  // Hand off to the long-running /process endpoint. The access token is
  // encrypted with AES-256-GCM and travels in an HMAC-signed message; /process
  // verifies the signature before doing anything.
  const encryptedAccessToken = encryptToken(accessToken);
  const message = signProcessMessage({
    jobToken: verified.jobToken,
    provider: verified.provider,
    mode: verified.mode,
    encryptedAccessToken,
  });

  // Internal hand-off origin. We can't call our own public hostname
  // (qorpera.com) because it's behind Cloudflare proxy — Cloudflare
  // challenges the bot-looking serverless-function fetch with a "Just a
  // moment..." 403 and /process never runs. VERCEL_URL points at the
  // direct *.vercel.app host of the current deployment, which bypasses
  // Cloudflare. Fall back to the public origin only when VERCEL_URL
  // isn't set (local dev).
  const origin = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : request.nextUrl.origin;

  // Hand off to /process in an `after()` block. Without `after()`, Vercel's
  // serverless function terminates the instant this handler returns its
  // response — and an unawaited fetch() often never actually makes it out
  // the door. `after()` keeps the function alive for the brief time it
  // takes to POST (/process itself returns early once it schedules its own
  // `after()` for the 800s pipeline, so this only blocks for ~1s).
  after(async () => {
    try {
      // Vercel Deployment Protection auth-walls *.vercel.app URLs by default.
      // "Protection Bypass for Automation" exposes a secret as
      // VERCEL_AUTOMATION_BYPASS_SECRET; we send it on this server-to-server
      // call so /process is reachable without disabling auth on the project.
      const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        "x-wiki-sample-message": message,
      };
      if (bypass) headers["x-vercel-protection-bypass"] = bypass;

      const res = await fetch(`${origin}/api/wiki-sample/process`, {
        method: "POST",
        headers,
      });
      if (!res.ok) {
        const body = await res.text().catch(() => "");
        throw new Error(`/process returned ${res.status}: ${body.slice(0, 200)}`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[wiki-sample/callback] failed to trigger /process: ${msg}`);
      await updateJob(verified.jobToken, { error: `process_trigger_failed: ${msg}` }).catch(() => {});
      await setStatus(verified.jobToken, "failed").catch(() => {});
    }
  });

  return NextResponse.redirect(
    new URL(`/ai-check/wiki-sample?token=${verified.jobToken}`, request.url)
  );
}
