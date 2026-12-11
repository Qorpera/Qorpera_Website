const { chromium } = require("playwright");
const [out, query] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const q = new URLSearchParams(query); const W = +(q.get("w") || 2400), H = +(q.get("h") || 1600);
  const p = await b.newPage({ viewport: { width: W, height: H } });
  p.on("console", (m) => m.type() !== "log" && console.log("console:", m.text().slice(0, 300)));
  p.on("pageerror", (e) => console.log("pageerror:", e.message));
  await p.goto("http://localhost:5210/laptop.html?" + query);
  await p.waitForFunction(() => document.documentElement.dataset.done === "1", null, { timeout: 180000 });
  const data = await p.evaluate(() => document.querySelector("canvas").toDataURL("image/png"));
  require("fs").writeFileSync(out, Buffer.from(data.split(",")[1], "base64"));
  await b.close();
})();
