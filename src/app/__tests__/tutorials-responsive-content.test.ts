import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("tutorial walkthrough responsive visuals", () => {
  test("keeps the tutorials page focused on the platform trailer", () => {
    const client = readRepoFile("src/app/learn/tutorials/client.tsx");

    expect(client).toContain("<PlatformVideoTile platform={platform} active={active} />");
    expect(client).toContain("{active.cta}");
    expect(client).toContain("{active.back}");
    expect(client).not.toContain("Detailed feature tutorials");
    expect(client).not.toContain("featureHeading");
    expect(client).not.toContain("TutorialTile");
    expect(client).not.toContain("active.features.map");
  });

  test("scales walkthrough video thumbnails as fixed artboards on phones", () => {
    const client = readRepoFile("src/app/learn/tutorials/client.tsx");
    const css = readRepoFile("src/app/globals.css");

    expect(client).toContain("tutorial-video-frame");
    expect(client).toContain("tutorial-video-artboard");
    expect(client).toContain("tutorial-atlas-artboard");
    expect(client).toContain("tutorial-work-artboard");
    expect(client).toContain("pt-24 sm:pt-40");
    expect(client).toContain("px-6 py-10 sm:py-14");

    expect(css).toContain(".tutorial-video-frame");
    expect(css).toContain(".tutorial-video-artboard");
    expect(css).toContain("--tutorial-artboard-width: 960px");
    expect(css).toContain("--tutorial-artboard-height: 540px");
    expect(css).toContain("--tutorial-artboard-scale: min(1, calc((100vw - 48px) / var(--tutorial-artboard-width)))");
    expect(css).toContain("height: calc(var(--tutorial-artboard-height) * var(--tutorial-artboard-scale))");
    expect(css).toContain("transform: scale(var(--tutorial-artboard-scale))");
  });
});
