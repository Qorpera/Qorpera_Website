import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8")
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n");
}

function readRuleBlock(css: string, selector: string, after: string) {
  const start = css.indexOf(after);
  expect(start).toBeGreaterThanOrEqual(0);

  const selectorStart = css.indexOf(selector, start);
  expect(selectorStart).toBeGreaterThanOrEqual(0);

  const blockStart = css.indexOf("{", selectorStart);
  expect(blockStart).toBeGreaterThanOrEqual(0);

  const blockEnd = css.indexOf("}", blockStart);
  expect(blockEnd).toBeGreaterThan(blockStart);

  return css.slice(selectorStart, blockEnd + 1);
}

describe("mobile responsive contracts", () => {
  test("keeps the landing hero from forcing phone-width overflow", () => {
    const landing = readRepoFile("src/app/landing-client.tsx");

    expect(landing).toContain("sm:whitespace-nowrap");
    expect(landing).toContain("text-[clamp(32px,11vw,64px)]");
    expect(landing).toContain("sm:text-[clamp(34px,4.5vw,64px)]");
    expect(landing).toContain("px-5 pb-20 pt-[100px] sm:px-6 sm:pt-[176px] lg:px-10");
    expect(landing).toContain("tracking-[-0.035em]");
    expect(landing).toContain("px-5");
    expect(landing).not.toContain("className=\"whitespace-nowrap underline");
  });

  test("uses transparent compact scrollbar treatment in phone preview surfaces", () => {
    const css = readRepoFile("src/app/globals.css");
    const shell = readRepoFile("src/components/operator-shell.tsx");
    const workspace = readRepoFile("src/app/phone-preview/phone-preview-workspace.tsx");

    expect(workspace).toContain("phone-preview-scrollbars");
    expect(shell).toContain("new URLSearchParams(window.location.search).has(\"phonePreview\")");
    expect(shell).toContain("document.documentElement.classList.add(\"phone-preview-scrollbars\")");
    expect(shell).toContain("document.body.classList.add(\"phone-preview-scrollbars\")");
    expect(css).toContain(".phone-preview-scrollbars");
    expect(css).toContain(".mobile-nav-scroll");
    expect(css).toContain("scrollbar-gutter: auto");
    expect(css).toContain("scrollbar-width: thin");
    expect(css).toContain("width: 8px");
    expect(css).toContain("background-color: transparent");
  });

  test("extends the site background underneath transparent scrollbar tracks", () => {
    const css = readRepoFile("src/app/globals.css");

    expect(css).toContain("html {\n    scroll-behavior: smooth;\n    background: var(--surface);");
    expect(css).toContain(".phone-preview-scrollbars {\n  background-color: var(--surface);");
    expect(css).toContain(".phone-preview-scrollbars::-webkit-scrollbar-track");
    expect(css).toContain("background-color: transparent");
  });

  test("keeps Work as a scaled artboard while simplifying phone-only chrome", () => {
    const css = readRepoFile("src/app/globals.css");

    expect(css).toContain("@media (max-width: 640px)");
    expect(css).toContain(".work-machine-scroll-shell");
    expect(css).toContain("--work-artboard-width: 1920px");
    expect(css).toContain("--work-stage-height: var(--work-artboard-height);");
    expect(css).toContain("height: calc(var(--work-artboard-height) * var(--work-artboard-scale))");
    expect(css).toContain("transform: translateX(-50%) scale(var(--work-artboard-scale))");
    expect(css).not.toContain("--work-stage-height: 640px");
    expect(css).not.toContain("--work-line-center: calc(50% - 22px)");
    expect(css).toContain(".work-conveyor");
    expect(css).toContain(".work-active-screen");
    expect(css).toContain("max-width: 100%");
    expect(css).not.toContain(".atlas-machine-stage");
    expect(css).not.toContain(".atlas-chat-card");

    const workTabletAnchor = "@media (max-width: 760px)";
    const workStickyRule = readRuleBlock(
      css,
      ".work-machine-sticky",
      workTabletAnchor,
    );
    expect(workStickyRule).toContain("position: static;");
    expect(workStickyRule).toContain("top: auto;");

    const workCtaRule = readRuleBlock(
      css,
      ".work-visual-cta",
      workTabletAnchor,
    );
    expect(workCtaRule).toContain("display: none;");
    expect(css).toContain("scale(var(--work-motion-scale, 1))");
  });

  test("scales Work machine illustrations as fixed-ratio artboards on phones", () => {
    const css = readRepoFile("src/app/globals.css");

    expect(css).toContain("--work-artboard-width: 1920px");
    expect(css).toContain("--work-artboard-height: 920px");
    expect(css).toContain("--work-artboard-scale: min(1, calc(100vw / var(--work-artboard-width)))");
    expect(css).toContain("height: calc(var(--work-artboard-height) * var(--work-artboard-scale))");
    expect(css).toContain("width: var(--work-artboard-width)");
    expect(css).toContain("transform: translateX(-50%) scale(var(--work-artboard-scale))");
    expect(css).not.toContain("--atlas-artboard-width");
    expect(css).not.toContain("--atlas-artboard-height");
    expect(css).not.toContain("--atlas-artboard-scale");
    expect(css).not.toContain("--work-readable-scale");
    expect(css).not.toContain("scale(var(--work-readable-scale");
  });
});
