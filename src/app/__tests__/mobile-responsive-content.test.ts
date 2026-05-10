import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("mobile responsive contracts", () => {
  test("keeps the landing hero from forcing phone-width overflow", () => {
    const landing = readRepoFile("src/app/landing-client.tsx");

    expect(landing).toContain("sm:whitespace-nowrap");
    expect(landing).toContain("text-[clamp(32px,11vw,64px)]");
    expect(landing).toContain("px-5");
    expect(landing).not.toContain("className=\"whitespace-nowrap underline");
  });

  test("adds phone-specific visual simplification rules", () => {
    const css = readRepoFile("src/app/globals.css");

    expect(css).toContain("@media (max-width: 640px)");
    expect(css).toContain(".work-machine-scroll-shell");
    expect(css).toContain("--work-stage-height: 560px");
    expect(css).toContain(".work-input-chute");
    expect(css).toContain(".work-active-screen");
    expect(css).toContain(".atlas-machine-stage");
    expect(css).toContain(".atlas-chat-card");
    expect(css).toContain("max-width: 100%");
  });
});
