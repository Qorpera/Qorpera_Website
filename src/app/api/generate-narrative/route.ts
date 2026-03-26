import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "no_api_key" }, { status: 503 });
  }

  try {
    const origin = request.headers.get("origin") || request.headers.get("referer") || "";
    const allowed = origin.includes("qorpera.com") || origin.includes("localhost");
    if (!allowed) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const {
      companyName,
      industry,
      lang = "da",
      reportRows,
      highCriticalCount,
      totalRoleCategories,
    } = body;

    const rolesSummary = (reportRows ?? [])
      .slice(0, 8)
      .map(
        (r: { name: string; count: number; tier: string }) =>
          `${r.name} (\u00d7${r.count}, ${r.tier} AI overlap)`
      )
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
      return NextResponse.json({ error: "api_error" }, { status: 502 });
    }

    const data = await res.json();
    const text =
      data.content?.[0]?.type === "text" ? data.content[0].text : "";

    return NextResponse.json({ narrative: text });
  } catch {
    return NextResponse.json({ error: "internal" }, { status: 500 });
  }
}
