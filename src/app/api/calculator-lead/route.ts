import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "calculator-leads.json");

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const lead = {
      email: String(body.email ?? ""),
      companyName: String(body.companyName ?? ""),
      industry: String(body.industry ?? ""),
      employeeCount: Number(body.employeeCount ?? 0),
      country: String(body.country ?? ""),
      weightedScore: Number(body.weightedScore ?? 0),
      totalHours: Number(body.totalHours ?? 0),
      freedPct: Number(body.freedPct ?? 0),
      selectedTools: Array.isArray(body.selectedTools) ? body.selectedTools.map(String) : [],
      submittedAt: new Date().toISOString(),
    };

    // Ensure data directory exists
    await fs.mkdir(DATA_DIR, { recursive: true });

    // Read existing leads or start fresh
    let leads: unknown[] = [];
    try {
      const raw = await fs.readFile(DATA_FILE, "utf-8");
      leads = JSON.parse(raw);
    } catch {
      // File doesn't exist yet — start empty
    }

    leads.push(lead);
    await fs.writeFile(DATA_FILE, JSON.stringify(leads, null, 2), "utf-8");

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
