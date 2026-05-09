import { NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { sendReportEmail } from "@/lib/email";
import { verifyTurnstile } from "@/lib/turnstile";
import {
  ApiRequestError,
  actionSubject,
  apiJson,
  boundedNumber,
  fieldString,
  isEmail,
  readJsonBody,
  signActionToken,
} from "@/lib/api-security";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "calculator-leads.json");

export async function POST(request: NextRequest) {
  try {
    const body = await readJsonBody<Record<string, unknown>>(request, 16 * 1024);

    const valid = await verifyTurnstile(body.turnstileToken as string | undefined);
    if (!valid) {
      return apiJson({ ok: false, error: "bot_detected" }, { status: 403 });
    }

    const email = fieldString(body.email, 320).toLowerCase();
    if (!isEmail(email)) {
      return apiJson({ ok: false, error: "invalid_email" }, { status: 400 });
    }

    const lead = {
      email,
      companyName: fieldString(body.companyName, 120),
      industry: fieldString(body.industry, 120),
      employeeCount: boundedNumber(body.employeeCount, 0, 1_000_000),
      country: fieldString(body.country, 80),
      weightedScore: boundedNumber(body.weightedScore, 0, 100),
      highCriticalCount: boundedNumber(body.highCriticalCount, 0, 500),
      totalRoleCategories: boundedNumber(body.totalRoleCategories, 0, 500),
      lang: body.lang === "en" ? "en" : "da",
      submittedAt: new Date().toISOString(),
    };

    // Local/dev persistence is best-effort. Email remains the source of truth
    // on Vercel, where the function filesystem is not durable.
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      let leads: unknown[] = [];
      try {
        const raw = await fs.readFile(DATA_FILE, "utf-8");
        leads = JSON.parse(raw);
      } catch {
        // File does not exist yet - start empty.
      }
      leads.push(lead);
      await fs.writeFile(DATA_FILE, JSON.stringify(leads, null, 2), "utf-8");
    } catch (err) {
      console.error(
        "[calculator-lead] local persistence failed:",
        err instanceof Error ? err.message : String(err)
      );
    }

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

    const narrativeToken = signActionToken({
      action: "generate_narrative",
      subject: actionSubject(lead.companyName),
    });

    return apiJson({ ok: true, narrativeToken });
  } catch (err) {
    if (err instanceof ApiRequestError) {
      return apiJson({ ok: false, error: err.code }, { status: err.status });
    }
    return apiJson({ ok: false }, { status: 500 });
  }
}
