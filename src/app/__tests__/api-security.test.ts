import { describe, expect, test, vi, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { POST as generateNarrative } from "@/app/api/generate-narrative/route";
import { actionSubject, signActionToken } from "@/lib/api-security";

function narrativeRequest(body: unknown) {
  return new NextRequest("https://qorpera.com/api/generate-narrative", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://qorpera.com",
    },
    body: JSON.stringify(body),
  });
}

describe("API anti-abuse controls", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    delete process.env.ANTHROPIC_API_KEY;
    delete process.env.APP_SECRET;
  });

  test("does not spend Anthropic tokens without a server-issued narrative token", async () => {
    process.env.ANTHROPIC_API_KEY = "anthropic-test-key";
    process.env.APP_SECRET = "app-secret-test-key";
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const res = await generateNarrative(
      narrativeRequest({
        companyName: "Qorpera",
        industry: "technology",
        lang: "en",
        reportRows: [{ name: "Operations", count: 3, tier: "High" }],
        highCriticalCount: 1,
        totalRoleCategories: 1,
      })
    );

    expect(res.status).toBe(403);
    expect(await res.json()).toEqual({ error: "auth_required" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  test("allows narrative generation with a matching short-lived server token", async () => {
    process.env.ANTHROPIC_API_KEY = "anthropic-test-key";
    process.env.APP_SECRET = "app-secret-test-key";
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({ content: [{ type: "text", text: "Generated narrative" }] }),
        { status: 200, headers: { "content-type": "application/json" } }
      )
    );
    vi.stubGlobal("fetch", fetchMock);

    const res = await generateNarrative(
      narrativeRequest({
        narrativeToken: signActionToken({
          action: "generate_narrative",
          subject: actionSubject("Qorpera"),
        }),
        companyName: "Qorpera",
        industry: "technology",
        lang: "en",
        reportRows: [{ name: "Operations", count: 3, tier: "High" }],
        highCriticalCount: 1,
        totalRoleCategories: 1,
      })
    );

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ narrative: "Generated narrative" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
