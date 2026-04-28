import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { sendReportEmail } from "@/lib/email";
import { verifyTurnstile } from "@/lib/turnstile";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "calculator-leads.json");

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const valid = await verifyTurnstile(body.turnstileToken);
    if (!valid) {
      return NextResponse.json({ ok: false, error: "bot_detected" }, { status: 403 });
    }

    const lead = {
      email: String(body.email ?? ""),
      companyName: String(body.companyName ?? ""),
      industry: String(body.industry ?? ""),
      employeeCount: Number(body.employeeCount ?? 0),
      country: String(body.country ?? ""),
      weightedScore: Number(body.weightedScore ?? 0),
      highCriticalCount: Number(body.highCriticalCount ?? 0),
      totalRoleCategories: Number(body.totalRoleCategories ?? 0),
      lang: String(body.lang ?? "da"),
      submittedAt: new Date().toISOString(),
    };

    // Save lead to JSON file
    await fs.mkdir(DATA_DIR, { recursive: true });
    let leads: unknown[] = [];
    try {
      const raw = await fs.readFile(DATA_FILE, "utf-8");
      leads = JSON.parse(raw);
    } catch {
      // File doesn't exist yet — start empty
    }
    leads.push(lead);
    await fs.writeFile(DATA_FILE, JSON.stringify(leads, null, 2), "utf-8");

    // Send report email before returning. Serverless runtimes can stop
    // background work after the response is sent.
    if (lead.email) {
      const result = await sendReportEmail({
        to: lead.email,
        companyName: lead.companyName,
        industry: lead.industry,
        employeeCount: lead.employeeCount,
        highCriticalCount: lead.highCriticalCount,
        totalRoleCategories: lead.totalRoleCategories,
        lang: lead.lang,
      });

      if (!result.ok) {
        console.error("[calculator-lead] Email send failed:", result.error);
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
