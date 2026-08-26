/* Renders Folio — the product mascot — as the site favicon.
 *
 * On the page a character is a tinted CSS mask plus two DOM nodes for eyes, so
 * there is no single image to point a <link rel="icon"> at. This composites the
 * same pieces onto a canvas: the silhouette recoloured with source-in, then the
 * eyes placed from the generated geometry, so the icon matches what the hero
 * mascot actually looks like rather than being drawn a second time by hand.
 *
 *   node scripts/make-favicon.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { CREATURE_EYES } from "../src/creature-data.js";

const CHARACTER = "folio";
const BODY = "#1684ff"; // cobalt, the tint Folio wears on the site
const EYE = "#ffffff";
const SIZES = [32, 180, 256];
const SRC = path.resolve(`public/creatures/${CHARACTER}.png`);
const PLAYWRIGHT = process.env.PLAYWRIGHT_CORE ?? "playwright-core";

const mod = await import(
  PLAYWRIGHT.startsWith(".") || path.isAbsolute(PLAYWRIGHT)
    ? pathToFileURL(PLAYWRIGHT).href
    : PLAYWRIGHT
);
const pw = mod.default ?? mod;

const browser = await pw.chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto("about:blank");

const b64 = fs.readFileSync(SRC).toString("base64");
for (const size of SIZES) {
  const data = await page.evaluate(
    async ({ b64, size, eyes, BODY, EYE }) => {
      const img = new Image();
      img.src = `data:image/png;base64,${b64}`;
      await img.decode();

      const c = document.createElement("canvas");
      c.width = size;
      c.height = size;
      const ctx = c.getContext("2d");
      ctx.imageSmoothingQuality = "high";

      /* Silhouette, then source-in to swap its colour but keep the alpha edge. */
      ctx.drawImage(img, 0, 0, size, size);
      ctx.globalCompositeOperation = "source-in";
      ctx.fillStyle = BODY;
      ctx.fillRect(0, 0, size, size);
      ctx.globalCompositeOperation = "source-over";

      /* Eye percentages are relative to a face layer inset -6% from the body. */
      const faceOrigin = -0.06 * size;
      const faceSize = 1.12 * size;
      const eye = (xPct, yPct, rotation) => {
        const w = (eyes.w / 100) * faceSize;
        const h = (eyes.h / 100) * faceSize;
        const cx = faceOrigin + (xPct / 100) * faceSize + w / 2;
        const cy = faceOrigin + (yPct / 100) * faceSize + h / 2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((rotation * Math.PI) / 180);
        ctx.fillStyle = EYE;
        ctx.beginPath();
        ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      eye(eyes.x1, eyes.y1, eyes.r1);
      eye(eyes.x2, eyes.y2, eyes.r2);

      return c.toDataURL("image/png").split(",")[1];
    },
    { b64, size, eyes: CREATURE_EYES[CHARACTER], BODY, EYE },
  );
  const out = path.resolve(`public/favicon-${size}.png`);
  fs.writeFileSync(out, Buffer.from(data, "base64"));
  console.log(`${path.basename(out)}  ${(fs.statSync(out).size / 1024).toFixed(1)}kb`);
}

await browser.close();
