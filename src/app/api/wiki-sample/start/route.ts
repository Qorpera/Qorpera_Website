import { NextRequest, NextResponse } from "next/server";
import { createJob, countRecentSamplesForEmail } from "@/lib/wiki-sample/storage";
import { runMockPipeline } from "@/lib/wiki-sample/mock-runner";
import { buildAuthorizeUrl, signState, type Provider } from "@/lib/wiki-sample/google-auth";
import { buildMicrosoftAuthorizeUrl } from "@/lib/wiki-sample/microsoft-auth";
import { verifyTurnstile } from "@/lib/turnstile";
import type { StartRequestBody, StartResponse } from "@/lib/wiki-sample/types";

/* ──────────────────────────────────────────────────────────────
   /api/wiki-sample/start

   Creates a job and decides how to proceed:
     • If provider="google" with GOOGLE_CLIENT_ID/SECRET/REDIRECT_URI + APP_SECRET/ENCRYPTION_KEY
       → return Google consent URL
     • If provider="microsoft" with MS_CLIENT_ID/SECRET/REDIRECT_URI + APP_SECRET/ENCRYPTION_KEY
       → return Microsoft consent URL
     • Otherwise → fire the mock pipeline and return the job token directly

   Low-friction by design: the user picks Google or Microsoft on the CTA,
   clicks, consents, done. No tenant/workspace setup required on their end.
   ────────────────────────────────────────────────────────────── */

function hasGoogleCreds(): boolean {
  return !!(
    process.env.GOOGLE_CLIENT_ID &&
    process.env.GOOGLE_CLIENT_SECRET &&
    process.env.GOOGLE_REDIRECT_URI &&
    (process.env.APP_SECRET || process.env.ENCRYPTION_KEY)
  );
}

function hasMicrosoftCreds(): boolean {
  return !!(
    process.env.MS_CLIENT_ID &&
    process.env.MS_CLIENT_SECRET &&
    process.env.MS_REDIRECT_URI &&
    (process.env.APP_SECRET || process.env.ENCRYPTION_KEY)
  );
}

export async function POST(request: NextRequest): Promise<NextResponse<StartResponse>> {
  try {
    const body = (await request.json()) as StartRequestBody;

    if (!body.email || !body.email.includes("@")) {
      return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
    }
    if (!body.companyName || !body.industry) {
      return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
    }

    const provider: Provider = body.provider === "microsoft" ? "microsoft" : "google";
    const mode: "company" | "team" | "self" =
      body.mode === "team" || body.mode === "self" ? body.mode : "company";

    // Fresh Turnstile challenge mounted on the CTA. Bot / burst protection;
    // complements the per-address cooldown below.
    const turnstileValid = await verifyTurnstile(body.turnstileToken);
    if (!turnstileValid) {
      return NextResponse.json({ ok: false, error: "bot_detected" }, { status: 403 });
    }

    // 3 samples per email per rolling 7-day window — generous enough for
    // legitimate iteration on a few accounts, tight enough to bound abuse.
    const SAMPLES_PER_WEEK = 3;
    const recentCount = await countRecentSamplesForEmail(body.email.trim(), 7);
    if (recentCount >= SAMPLES_PER_WEEK) {
      return NextResponse.json(
        { ok: false, error: "rate_limited_recent_sample" },
        { status: 429 }
      );
    }

    const job = await createJob({
      email: body.email.trim(),
      companyName: body.companyName.trim(),
      industry: body.industry,
      lang: body.lang === "en" ? "en" : "da",
    });

    const providerReady =
      provider === "google" ? hasGoogleCreds() : hasMicrosoftCreds();

    if (providerReady) {
      const state = signState({ jobToken: job.token, mode, provider });
      const redirectUrl =
        provider === "google" ? buildAuthorizeUrl(state) : buildMicrosoftAuthorizeUrl(state);
      return NextResponse.json({ ok: true, token: job.token, redirectUrl });
    }

    // No creds for the chosen provider — run the mock pipeline so dev flow works.
    runMockPipeline(job.token).catch((err) => {
      console.error("[wiki-sample/start] mock runner failed:", err);
    });
    return NextResponse.json({ ok: true, token: job.token, redirectUrl: null });
  } catch (err) {
    console.error("[wiki-sample/start] error:", err);
    return NextResponse.json({ ok: false, error: "internal" }, { status: 500 });
  }
}
