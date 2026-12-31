import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const PAGES = ["index.html", "platform.html", "agentbox.html", "forsikring.html"];
const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("every start button leads to a new company, and every sign-in link to the app itself", () => {
  for (const file of PAGES) {
    const links = [...read(file).matchAll(/<a [^>]*href="([^"]+)"[^>]*>([^<]+)/g)];
    const leadsTo = (words) => [...new Set(links.filter((link) => link[2] === words).map((link) => link[1]))];
    assert.deepEqual(leadsTo("Start din virksomhed"), ["https://app.qorpera.com/#/new"], file);
    assert.deepEqual(leadsTo("Log ind"), ["https://app.qorpera.com"], file);
  }
});
