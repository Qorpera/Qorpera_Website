import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("mobile marketing shell", () => {
  test("exposes complete navigation in a phone drawer", () => {
    const shell = readRepoFile("src/components/operator-shell.tsx");

    expect(shell).toContain("const ALL_MOBILE_LINKS");
    expect(shell).toContain("function MobileNav");
    expect(shell).toContain("aria-label=\"Open navigation\"");
    expect(shell).toContain("aria-label=\"Close navigation\"");
    expect(shell).toContain("document.body.style.overflow = \"hidden\"");
    expect(shell).toContain("setMobileOpen(false)");

    for (const href of [
      "/ai-check",
      "/data-hosting",
      "/atlas",
      "/work",
      "/learn/tutorials",
      "/learn/faq",
      "/use-cases",
      "/documents",
      "/about",
      "/research",
      "/news",
      "/signup?product=qorpera-atlas",
      "/signup?product=qorpera-work",
    ]) {
      expect(shell).toContain(`href: "${href}"`);
    }

    expect(shell).not.toContain("<div className=\"sm:hidden\">\n            <TryQorperaMenu");
  });
});
