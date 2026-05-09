import { NextRequest, type NextResponse } from "next/server";
import { createJob, countRecentSamplesForEmail } from "@/lib/wiki-sample/storage";
import { runMockPipeline } from "@/lib/wiki-sample/mock-runner";
import { buildAuthorizeUrl, signState, type Provider } from "@/lib/wiki-sample/google-auth";
import { buildMicrosoftAuthorizeUrl } from "@/lib/wiki-sample/microsoft-auth";
import { verifyTurnstile } from "@/lib/turnstile";
import type { StartRequestBody, StartResponse } from "@/lib/wiki-sample/types";
import {
  ApiRequestError,
  apiJson,
  fieldString,
  isEmail,
  readJsonBody,
} from "@/lib/api-security";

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
    const raw = await readJsonBody<Record<string, unknown>>(request, 16 * 1024);
    const body: StartRequestBody = {
      email: fieldString(raw.email, 320).toLowerCase(),
      companyName: fieldString(raw.companyName, 120),
      industry: fieldString(raw.industry, 120),
      lang: raw.lang === "en" ? "en" : "da",
      provider: raw.provider === "microsoft" ? "microsoft" : "google",
      mode: raw.mode === "team" || raw.mode === "self" ? raw.mode : "company",
      turnstileToken:
        typeof raw.turnstileToken === "string" ? raw.turnstileToken : undefined,
    };

    if (!isEmail(body.email)) {
      return apiJson({ ok: false, error: "invalid_email" }, { status: 400 });
    }
    if (!body.companyName || !body.industry) {
      return apiJson({ ok: false, error: "missing_fields" }, { status: 400 });
    }

    const provider: Provider = body.provider === "microsoft" ? "microsoft" : "google";
    const mode: "company" | "team" | "self" =
      body.mode === "team" || body.mode === "self" ? body.mode : "company";

    const turnstileValid = await verifyTurnstile(body.turnstileToken);
    if (!turnstileValid) {
      return apiJson({ ok: false, error: "bot_detected" }, { status: 403 });
    }

    const samplesPerWeek = 3;
    const recentCount = await countRecentSamplesForEmail(body.email, 7);
    if (recentCount >= samplesPerWeek) {
      return apiJson(
        { ok: false, error: "rate_limited_recent_sample" },
        { status: 429 }
      );
    }

    const job = await createJob({
      email: body.email,
      companyName: body.companyName,
      industry: body.industry,
      lang: body.lang,
    });

    const providerReady = provider === "google" ? hasGoogleCreds() : hasMicrosoftCreds();

    if (providerReady) {
      const state = signState({ jobToken: job.token, mode, provider });
      const redirectUrl =
        provider === "google" ? buildAuthorizeUrl(state) : buildMicrosoftAuthorizeUrl(state);
      return apiJson({ ok: true, token: job.token, redirectUrl });
    }

    runMockPipeline(job.token).catch((err) => {
      console.error("[wiki-sample/start] mock runner failed:", err);
    });
    return apiJson({ ok: true, token: job.token, redirectUrl: null });
  } catch (err) {
    if (err instanceof ApiRequestError) {
      return apiJson({ ok: false, error: err.code }, { status: err.status });
    }
    console.error("[wiki-sample/start] error:", err);
    return apiJson({ ok: false, error: "internal" }, { status: 500 });
  }
}
