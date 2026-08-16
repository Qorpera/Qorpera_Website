import { describe, expect, it } from "vitest";
import { GET, HEAD } from "../invitation/route";

describe("profile invitation HTTPS handoff", () => {
  it("keeps invitation data in the fragment and launches the app only after a click", async () => {
    const response = GET();
    const page = await response.text();

    expect(response.headers.get("content-type")).toBe("text/html; charset=utf-8");
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(response.headers.get("referrer-policy")).toBe("no-referrer");
    expect(page).toContain("location.hash");
    expect(page).toContain("history.replaceState");
    expect(page).toContain("qorpera://profile-invitation/");
    expect(page).toContain('addEventListener("click"');
    expect(page).not.toContain("console.");
    expect(page).not.toMatch(/<script\s+src=/);
  });

  it("returns the same privacy headers without a body for HEAD", async () => {
    const response = HEAD();

    expect(await response.text()).toBe("");
    expect(response.headers.get("content-security-policy")).toContain("frame-ancestors 'none'");
    expect(response.headers.get("x-frame-options")).toBe("DENY");
  });
});
