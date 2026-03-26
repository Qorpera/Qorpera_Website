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
      totalHrsWeek,
      weightedScore,
      industryAvg,
    } = body;

    const rolesSummary = (reportRows ?? [])
      .slice(0, 8)
      .map(
        (r: { name: string; count: number; score: number; hrsPerWeek: number }) =>
          `${r.name} (×${r.count}, score ${r.score}/10, ${r.hrsPerWeek.toFixed(1)} hrs/week)`
      )
      .join("\n");

    const systemPrompt = `You are a business analyst writing a short, personalized AI exposure narrative for a company.
Write exactly 200 words. Be specific to the company and their roles.
Language: ${lang === "da" ? "Danish" : "English"}.
Tone: professional, opportunity-focused, not threatening. Do not predict job losses.
Highlight the top 2-3 highest-exposure roles and describe what work those roles could offload.
Give one specific operational scenario for the ${industry} industry.`;

    const userPrompt = `Company: ${companyName}
Industry: ${industry}
Total AI-addressable hours/week: ~${Math.round(totalHrsWeek)}
Weighted AI exposure score: ${weightedScore.toFixed(1)}/10
Industry average: ${industryAvg.toFixed(1)}/10

Role breakdown:
${rolesSummary}`;

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 400,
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
