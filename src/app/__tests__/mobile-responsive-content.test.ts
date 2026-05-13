import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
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
    expect(css).toContain(".atlas-machine-stage");
    expect(css).toContain(".atlas-chat-card");
    expect(css).toContain("max-width: 100%");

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

    const finalPhoneStageOverride = css.lastIndexOf(
      ".atlas-machine-stage {\n    min-height: 640px;",
    );
    const finalNarrowStageOverride = css.lastIndexOf(
      ".atlas-machine-stage {\n    min-height: 760px;",
    );
    expect(finalPhoneStageOverride).toBeGreaterThan(finalNarrowStageOverride);

    const finalPhoneChatOverride = css.lastIndexOf(
      ".atlas-chat-card {\n    top: 47%;\n    width: min(320px, calc(100% - 28px));",
    );
    const finalNarrowChatOverride = css.lastIndexOf(
      ".atlas-chat-card {\n    top: 41%;\n    width: min(310px, 78%);",
    );
    expect(finalPhoneChatOverride).toBeGreaterThan(finalNarrowChatOverride);
  });

  test("scales product machine illustrations as fixed-ratio artboards on phones", () => {
    const css = readRepoFile("src/app/globals.css");

    expect(css).toContain("--work-artboard-width: 1920px");
    expect(css).toContain("--work-artboard-height: 920px");
    expect(css).toContain("--work-artboard-scale: min(1, calc(100vw / var(--work-artboard-width)))");
    expect(css).toContain("height: calc(var(--work-artboard-height) * var(--work-artboard-scale))");
    expect(css).toContain("width: var(--work-artboard-width)");
    expect(css).toContain("transform: translateX(-50%) scale(var(--work-artboard-scale))");
    expect(css).not.toContain("--work-artboard-width: 1180px");

    expect(css).toContain("--atlas-artboard-width: 1180px");
    expect(css).toContain("--atlas-artboard-height: 720px");
    expect(css).toContain("--work-artboard-height: 920px");
    expect(css).toContain("--atlas-artboard-scale: min(1, calc(100vw / var(--atlas-artboard-width)))");
    expect(css).toContain("height: calc(var(--atlas-artboard-height) * var(--atlas-artboard-scale))");
    expect(css).toContain("width: var(--atlas-artboard-width)");
    expect(css).toContain("transform: scale(var(--atlas-artboard-scale))");
  });

  test("simplifies the Atlas phone illustration while keeping the prompt and title readable", () => {
    const css = readRepoFile("src/app/globals.css");
    const productPage = readRepoFile("src/components/product-detail-page.tsx");

    expect(css).toContain("--atlas-readable-text-scale: 2.05");
    expect(css).toContain("--atlas-chat-artboard-width: 560px");
    expect(css).toContain("width: var(--atlas-chat-artboard-width)");
    expect(css).toContain(".atlas-search-panel,\n  .atlas-profile-note,\n  .atlas-cursor {\n    display: none;");
    expect(css).toContain(".atlas-chat-response-phone");
    expect(css).toContain(".atlas-chat-response-full {\n    display: none;");
    expect(css).toContain(".atlas-chat-response-phone {\n    display: block;");
    expect(css).toContain(".atlas-expanded-cta {\n    display: grid;");
    expect(css).toContain("justify-items: start;");
    expect(css).toContain("text-align: left;");
    expect(css).toContain("opacity: 1 !important;");
    expect(css).toContain("pointer-events: none !important;");
    expect(css).toContain(".atlas-expanded-cta a {\n    display: none;");
    expect(css).toContain(".atlas-chat-top {\n    display: none;");
    const atlasPhoneAnchor = "--atlas-readable-text-scale: 2.05";
    const acrylicChatRule = readRuleBlock(css, ".atlas-chat-card", atlasPhoneAnchor);
    expect(acrylicChatRule).toContain("isolation: isolate;");
    expect(acrylicChatRule).toContain("overflow: hidden;");
    expect(acrylicChatRule).toContain("border: 0;");
    expect(acrylicChatRule).toContain("background: transparent;");
    expect(acrylicChatRule).toContain("box-shadow: none;");
    expect(acrylicChatRule).not.toContain("backdrop-filter:");
    const acrylicBackdropRule = readRuleBlock(css, ".atlas-chat-card::before", atlasPhoneAnchor);
    expect(acrylicBackdropRule).toContain("border: 1px solid rgba(255, 255, 255, 0.58);");
    expect(acrylicBackdropRule).toContain("outline: 2px solid rgba(15, 17, 23, 0.22);");
    expect(acrylicBackdropRule).toContain("outline-offset: -1px;");
    expect(acrylicBackdropRule).toContain("background: rgba(255, 255, 255, 0.5);");
    expect(acrylicBackdropRule).toContain("backdrop-filter: blur(16px) saturate(1.15);");
    expect(acrylicBackdropRule).toContain("-webkit-backdrop-filter: blur(16px) saturate(1.15);");
    expect(acrylicBackdropRule).toContain("box-shadow:");
    const chatContentLayerRule = readRuleBlock(css, ".atlas-chat-card > *", atlasPhoneAnchor);
    expect(chatContentLayerRule).toContain("position: relative;");
    expect(chatContentLayerRule).toContain("z-index: 1;");
    const acrylicThreadRule = readRuleBlock(css, ".atlas-chat-thread", atlasPhoneAnchor);
    expect(acrylicThreadRule).toContain("gap: 10px;");
    expect(acrylicThreadRule).toContain("padding: 14px;");
    const atlasBookmarkRule = readRuleBlock(css, ".atlas-visual-brand", atlasPhoneAnchor);
    expect(atlasBookmarkRule).toContain("min-width: 160px;");
    expect(atlasBookmarkRule).toContain("height: 48px;");
    expect(atlasBookmarkRule).toContain("font-size: 18px;");
    expect(css).toContain("width: 310px;");
    expect(css).toContain("min-height: 132px;");
    expect(css).toContain("border-radius: 18px;");
    expect(css).toContain("font-size: calc(15px * var(--atlas-readable-text-scale))");
    expect(css).toContain(".atlas-orbit-window[data-atlas-window=\"2\"]");
    expect(css).toContain(".atlas-orbit-window[data-atlas-window=\"3\"]");
    const atlasPhoneRules = css.slice(css.indexOf(atlasPhoneAnchor));
    expect(atlasPhoneRules).toContain(".atlas-orbit-window[data-atlas-window=\"5\"] {\n    display: none;");
    expect(atlasPhoneRules).not.toContain(".atlas-orbit-window[data-atlas-window=\"4\"],\n  .atlas-orbit-window[data-atlas-window=\"5\"]");
    expect(atlasPhoneRules).not.toContain(".atlas-orbit-window[data-atlas-window=\"2\"],\n  .atlas-orbit-window[data-atlas-window=\"3\"],\n  .atlas-orbit-window[data-atlas-window=\"4\"]");
    expect(css).toContain("display: none;");

    expect(css).not.toContain("--atlas-window-readable-scale");
    expect(css).not.toContain("--atlas-chat-readable-scale");
    expect(css).not.toContain("--atlas-bookmark-readable-scale");
    expect(css).not.toContain("--work-readable-scale");
    expect(css).not.toContain("scale(var(--work-readable-scale");

    expect(productPage).toContain("atlas-chat-response-full");
    expect(productPage).toContain("atlas-chat-response-phone");
    expect(productPage).toContain("Done:");
    expect(productPage).not.toContain("\"Done: file.\"");
    expect(productPage).not.toContain("\"Færdig: fil.\"");
    expect(productPage).toContain("expandedTitle: \"AI with context\"");
    expect(productPage).toContain("expandedTitle: \"AI med kontekst\"");
    expect(productPage).not.toContain("expandedTitle: \"AI that knows your operations\"");
    expect(productPage).not.toContain("expandedTitle: \"AI, der kender jeres drift\"");
    expect(productPage).not.toContain("scale(var(--atlas-window-readable-scale");
    expect(productPage).not.toContain("scale(var(--atlas-chat-readable-scale");
    expect(productPage).not.toContain("scale(var(--atlas-cursor-readable-scale");
  });
});
