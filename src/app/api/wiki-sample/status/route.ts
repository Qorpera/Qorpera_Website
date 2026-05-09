import { NextRequest, type NextResponse } from "next/server";
import { apiJson, maskEmail } from "@/lib/api-security";
import { getJob } from "@/lib/wiki-sample/storage";
import type { StatusResponse } from "@/lib/wiki-sample/types";

/* GET /api/wiki-sample/status?token=xxx
   Returns the job's current state without exposing tokens,
   encrypted secrets, raw source data, or full email addresses. */
export async function GET(request: NextRequest): Promise<NextResponse<StatusResponse>> {
  const token = request.nextUrl.searchParams.get("token");
  if (!token) {
    return apiJson({ ok: false, error: "missing_token" }, { status: 400 });
  }

  const job = await getJob(token);
  if (!job) {
    return apiJson({ ok: false, error: "not_found" }, { status: 404 });
  }

  return apiJson({
    ok: true,
    job: {
      status: job.status,
      companyName: job.companyName,
      maskedEmail: maskEmail(job.email),
      lang: job.lang,
      itemsSeen: job.itemsSeen,
      itemsTotal: job.itemsTotal,
      runOutput: job.runOutput,
      error: job.error,
    },
  });
}
