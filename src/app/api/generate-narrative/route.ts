import { NextRequest } from "next/server";
import {
  ApiRequestError,
  actionSubject,
  apiJson,
  boundedNumber,
  fieldString,
  readJsonBody,
  verifyActionToken,
} from "@/lib/api-security";

type NarrativeRequestBody = {
  narrativeToken?: unknown;
  companyName?: unknown;
  industry?: unknown;
  lang?: unknown;
  reportRows?: unknown;
  highCriticalCount?: unknown;
  totalRoleCategories?: unknown;
};

export async function POST(request: NextRequest) {
  try {
    const body = await readJsonBody<NarrativeRequestBody>(request, 16 * 1024);
    const companyName = fieldString(body.companyName, 120);
    const industry = fieldString(body.industry, 120);
    const lang = body.lang === "en" ? "en" : "da";

    if (!companyName || !industry) {
      return apiJson({ error: "missing_fields" }, { status: 400 });
    }

    let authorized = false;
    try {
      authorized = !!verifyActionToken(body.narrativeToken, {
        action: "generate_narrative",
        maxAgeMs: 5 * 60 * 1000,
        subject: actionSubject(companyName),
      });
    } catch {
      return apiJson({ error: "auth_unavailable" }, { status: 503 });
    }

    if (!authorized) {
      return apiJson({ error: "auth_required" }, { status: 403 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return apiJson({ error: "no_api_key" }, { status: 503 });
    }

    const reportRows = Array.isArray(body.reportRows) ? body.reportRows : [];
    const highCriticalCount = boundedNumber(body.highCriticalCount, 0, 500);
    const totalRoleCategories = boundedNumber(body.totalRoleCategories, 0, 500);

    const rolesSummary = (reportRows ?? [])
      .slice(0, 8)
      .map(
        (r: unknown) => {
          const row = r as Record<string, unknown>;
          return `${fieldString(row.name, 80)} (\u00d7${boundedNumber(row.count, 0, 1000)}, ${fieldString(row.tier, 30)} AI overlap)`;
        }
      )
      .filter((row) => !row.startsWith(" ("))
      .join("\n");

    const systemPrompt = `You are a business analyst writing a short, personalized AI transformation narrative for a company.
Write 200-300 words. Be specific to the company and their roles.
Language: ${lang === "da" ? "Danish" : "English"}.
Tone: professional, opportunity-focused, not threatening. Do not predict job losses or cite specific hours, percentages, or monetary values.
Focus on: (1) What AI transformation typically looks like for their highest-exposure roles — describe how workflows change in practice, (2) One specific operational scenario for the ${industry} industry showing current workflow vs. AI-integrated workflow, (3) A brief bridge to how companies successfully navigate this transition.
Do NOT mention specific scores, hours per week, or monetary values. Use the tier labels (Limited, Significant, High, Critical) when referencing exposure levels.`;

    const userPrompt = `Company: ${companyName}
Industry: ${industry}
Team: ${totalRoleCategories} role categories, ${highCriticalCount} at High or Critical AI overlap

Role breakdown:
${rolesSummary}

Describe what AI transformation looks like in practice for their highest-exposure roles in the ${industry} industry.`;

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 500,
        system: systemPrompt,
        messages: [{ role: "user", content: userPrompt }],
      }),
    });

    if (!res.ok) {
      return apiJson({ error: "api_error" }, { status: 502 });
    }

    const data = await res.json();
    const text =
      data.content?.[0]?.type === "text" ? data.content[0].text : "";

    return apiJson({ narrative: text });
  } catch (err) {
    if (err instanceof ApiRequestError) {
      return apiJson({ error: err.code }, { status: err.status });
    }
    return apiJson({ error: "internal" }, { status: 500 });
  }
}
