import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";

function readRepoFile(path: string) {
  return readFileSync(join(process.cwd(), path), "utf8");
}

function listFiles(dir: string): string[] {
  return readdirSync(join(process.cwd(), dir)).flatMap((entry) => {
    const relativePath = join(dir, entry);
    const absolutePath = join(process.cwd(), relativePath);

    if (statSync(absolutePath).isDirectory()) {
      return listFiles(relativePath);
    }

    return relativePath.endsWith(".tsx") ? [relativePath] : [];
  });
}

describe("Qorpera typography system", () => {
  test("loads the Source foundation as Qorpera Sans and Qorpera Serif", () => {
    const layout = readRepoFile("src/app/layout.tsx");

    expect(layout).toContain("Source_Sans_3");
    expect(layout).toContain("Source_Serif_4");
    expect(layout).toContain('variable: "--font-qorpera-sans"');
    expect(layout).toContain('variable: "--font-qorpera-serif"');
    expect(layout).toContain("qorperaSans.variable");
    expect(layout).toContain("qorperaSerif.variable");
    expect(layout).not.toContain("DM_Sans");
    expect(layout).not.toContain("Newsreader");
  });

  test("uses Qorpera Sans as the site default and Qorpera Serif as the display serif", () => {
    const css = readRepoFile("src/app/globals.css");

    expect(css).toContain("--font-display: var(--font-qorpera-sans)");
    expect(css).toContain("--font-body: var(--font-qorpera-sans)");
    expect(css).toContain("--font-editorial: var(--font-qorpera-serif)");
    expect(css).toContain("--font-dm-sans: var(--font-qorpera-sans)");
    expect(css).toContain("--font-newsreader: var(--font-qorpera-serif)");
    expect(css).toContain("--default-font-family: var(--font-qorpera-sans)");
    expect(css).toContain('--font-sans: var(--font-qorpera-sans), "Source Sans 3"');
    expect(css).toContain('--font-serif: var(--font-qorpera-serif), "Source Serif 4"');
    expect(css).toMatch(/body \{[\s\S]*?font-family: var\(--font-body\);/);
  });

  test("keeps non-italic body copy on Qorpera Sans", () => {
    const offenders = ["src/app", "src/components"]
      .flatMap(listFiles)
      .flatMap((file) => {
        const lines = readRepoFile(file)
          .split("\n")
          .map((line) => line.trim());

        return lines
          .map((text, index) => ({
            file,
            line: index + 1,
            previous2: lines[index - 2] ?? "",
            previous: lines[index - 1] ?? "",
            text,
          }))
          .filter(({ file, text }) => {
            if (!text.includes("font-serif") || text.includes("italic")) return false;
            if (file.endsWith("harness-diagram.tsx")) return false;
            if (text.includes("Qorpera Serif")) return false;
            if (text.startsWith("*") || text.startsWith("/*")) return false;
            if (text.includes("blockquote")) return false;

            return true;
          })
          .filter(({ previous2, previous, text }) => !/<h[1-3]\b/.test(`${previous2} ${previous} ${text}`));
      });

    expect(offenders).toEqual([]);
  });

  test("applies the Qorpera text roles to blog pages", () => {
    const blogShell = readRepoFile("src/components/blog-post-shell.tsx");
    const blogIndex = readRepoFile("src/app/blog/client.tsx");

    expect(blogShell).toContain("<h1 className=\"mt-4 font-serif");
    expect(blogShell).toContain("className=\"mt-16 mb-5 scroll-mt-24 font-serif");
    expect(blogShell).toContain("className=\"mt-10 mb-3 scroll-mt-24 font-serif");
    expect(blogShell).toContain("<p className=\"mb-6 font-sans");
    expect(blogShell).not.toContain("Text sits in Newsreader");
    expect(blogShell).not.toContain("headings stay DM Sans");

    expect(blogIndex).toContain("className=\"font-serif text-[clamp(32px,4.5vw,56px)]");
    expect(blogIndex).toContain("<h2 className=\"mt-3 font-serif");
    expect(blogIndex).toContain("className=\"font-sans text-[17px]");
  });
});
