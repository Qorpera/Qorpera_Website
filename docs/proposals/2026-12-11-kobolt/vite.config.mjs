import { fileURLToPath } from "node:url";
import { cpSync } from "node:fs";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const LANDING = here("../../../landing/");
const SHARED = ["cast/v4", "people", "lerhave"];

export default ({ command }) => ({
  root: here("./"),
  base: "./",
  publicDir: command === "serve" ? `${LANDING}public` : false,
  css: { postcss: { plugins: [] } },
  resolve: { alias: { "@landing": `${LANDING}src` } },
  server: { port: 5190, strictPort: true, fs: { allow: [here("../../../")] } },
  build: { outDir: here("./dist"), emptyOutDir: true, assetsInlineLimit: 0, rollupOptions: { input: { index: here("./index.html"), hero: here("./hero.html") } } },
  plugins: [{
    name: "kobolt-shared-files",
    apply: "build",
    transform(code, id) {
      if (id.includes("/landing/src/")) return code.replace(/(["`])\/(cast|people|lerhave)\//g, "$1./$2/");
    },
    closeBundle() {
      for (const p of SHARED) cpSync(`${LANDING}public/${p}`, here(`./dist/${p}`), { recursive: true });
      for (const f of ["LICENSE-client.txt", "source-sans-3-OFL.txt"]) cpSync(here(`./hero/${f}`), here(`./dist/licenses/${f}`));
    },
  }],
});
