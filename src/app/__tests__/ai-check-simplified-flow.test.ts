import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("AI Check simplified flow", () => {
  test("does not offer the personalized data analysis path", () => {
    const calculator = readRepoFile("src/app/ai-check/calculator.tsx");

    expect(calculator).not.toContain('import { WS } from "@/lib/wiki-sample-i18n"');
    expect(calculator).not.toContain("startWikiSample");
    expect(calculator).not.toContain('/api/wiki-sample/start');
    expect(calculator).not.toContain("Connect Google");
    expect(calculator).not.toContain("Connect Microsoft");
    expect(calculator).not.toContain("Skip — just show the basic report");
    expect(calculator).not.toContain("wsTurnstileToken");
    expect(calculator).not.toContain("wsLoading");
    expect(calculator).not.toContain("GoogleMark");
    expect(calculator).not.toContain("MicrosoftMark");
  });

  test("keeps the report on deterministic analysis without client AI calls", () => {
    const calculator = readRepoFile("src/app/ai-check/calculator.tsx");
    const leadRoute = readRepoFile("src/app/api/calculator-lead/route.ts");

    expect(calculator).toContain("function narrative(): string");
    expect(calculator).toContain("{narrative()}");
    expect(calculator).not.toContain('/api/generate-narrative');
    expect(calculator).not.toContain("llmNarrative");
    expect(calculator).not.toContain("narrativeLoading");
    expect(calculator).not.toContain("narrativeToken");
    expect(leadRoute).not.toContain("signActionToken");
    expect(leadRoute).not.toContain("narrativeToken");
  });
});
