import { NextRequest, NextResponse } from "next/server";
import { getJob } from "@/lib/wiki-sample/storage";
import type { StatusResponse } from "@/lib/wiki-sample/types";

/* GET /api/wiki-sample/status?token=xxx
   Returns the job's current state without exposing any tokens,
   encrypted secrets, or raw source data. Called every ~2s by the
   waiting page. */
export async function GET(request: NextRequest): Promise<NextResponse<StatusResponse>> {
  const token = request.nextUrl.searchParams.get("token");
  if (!token) {
    return NextResponse.json({ ok: false, error: "missing_token" }, { status: 400 });
  }

  const job = await getJob(token);
  if (!job) {
    return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
  }

  // Explicit field whitelist — never leak Google tokens or raw chunks.
  return NextResponse.json({
    ok: true,
    job: {
      token: job.token,
      status: job.status,
      companyName: job.companyName,
      email: job.email,
      lang: job.lang,
      itemsSeen: job.itemsSeen,
      itemsTotal: job.itemsTotal,
      runOutput: job.runOutput,
      error: job.error,
    },
  });
}
