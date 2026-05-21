import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("tutorials holding page", () => {
  test("explains that the Qorpera Desktop demo video is being finalized", () => {
    const client = readRepoFile("src/app/learn/tutorials/client.tsx");

    expect(client).toContain("We are currently finalizing the demo video for Qorpera Desktop");
    expect(client).toContain("Come back when it is ready");
    expect(client).toContain("Vi er ved at færdiggøre demovideoen for Qorpera Desktop");
    expect(client).toContain("Kom tilbage, når den er klar");
  });

  test("removes empty video thumbnails and routes visitors to product pages", () => {
    const client = readRepoFile("src/app/learn/tutorials/client.tsx");
    const css = readRepoFile("src/app/globals.css");

    expect(client).toContain('href: "/desktop"');
    expect(client).not.toContain('href: "/work"');
    expect(client).not.toContain('href: "/atlas"');
    expect(client).toContain('href: "/use-cases"');
    expect(client).toContain('href: "/documents"');
    expect(client).not.toContain('href: "/platform"');

    expect(client).not.toContain("PlatformVideoTile");
    expect(client).not.toContain("AtlasHomeThumbnail");
    expect(client).not.toContain("GenericPlatformThumbnail");
    expect(client).not.toContain("tutorial-video-frame");
    expect(client).not.toContain("tutorial-video-artboard");
    expect(client).not.toContain("tutorial-atlas-artboard");
    expect(client).not.toContain("tutorial-work-artboard");

    expect(css).not.toContain(".tutorial-video-frame");
    expect(css).not.toContain(".tutorial-video-artboard");
  });
});
