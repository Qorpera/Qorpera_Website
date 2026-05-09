import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { metadata as dataHostingMetadata } from "@/app/data-hosting/page";

const root = process.cwd();

function readRepoFile(relativePath: string) {
  return readFileSync(path.join(root, relativePath), "utf8");
}

describe("data hosting content contract", () => {
  test("keeps data hosting indexable with a self canonical", () => {
    expect(dataHostingMetadata.alternates).toEqual({ canonical: "/data-hosting" });
  });

  test("does not publish Passport product framing", () => {
    const dataHostingClient = readRepoFile("src/app/data-hosting/client.tsx");
    const navigation = readRepoFile("src/components/operator-shell.tsx");

    expect(dataHostingClient).not.toMatch(/Passport|passport|Airport|Market/);
    expect(navigation).not.toContain("/data-hosting#passport");
    expect(navigation).not.toMatch(/Passport/);
  });
});
