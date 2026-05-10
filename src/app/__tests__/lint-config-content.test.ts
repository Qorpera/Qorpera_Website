import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("lint configuration", () => {
  test("keeps generated browser runtime profiles out of lint", () => {
    const eslintConfig = readRepoFile("eslint.config.mjs");
    const gitignore = readRepoFile(".gitignore");

    expect(gitignore).toContain(".runtime/");
    expect(eslintConfig).toContain(".runtime/**");
  });
});
