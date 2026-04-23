import { NextRequest, NextResponse } from "next/server";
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

  // Fetch the origin for the internal hand-off (use the incoming request's origin).
  const origin = request.nextUrl.origin;
  // Fire-and-forget POST. We don't await — the response comes back fast and
  // /process takes over. A network failure here would leave the job stuck in
  // "ingesting"; the waiting page times out gracefully.
  fetch(`${origin}/api/wiki-sample/process`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-wiki-sample-message": message,
    },
  }).catch((err) => {
    console.error(`[wiki-sample/callback] failed to trigger /process:`, err);
    updateJob(verified.jobToken, { error: "process_trigger_failed" }).catch(() => {});
    setStatus(verified.jobToken, "failed").catch(() => {});
  });

  return NextResponse.redirect(
    new URL(`/ai-check/wiki-sample?token=${verified.jobToken}`, request.url)
  );
}
