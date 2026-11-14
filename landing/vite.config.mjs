import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { NAME, TAGLINE } from "./src/brand.js";
import { fileURLToPath } from "node:url";

/* a page at the root of landing/, as an absolute path (Rollup wants one whatever the working directory is) */
const page = (name) => fileURLToPath(new URL(`./${name}.html`, import.meta.url));

/* index.html cannot import a module, so the brand values are substituted in.
 * Same source as the app: src/brand.js. Do not hand-edit the title or og: tags. */
function brandHtml() {
  return {
    name: "brand-html",
    transformIndexHtml(html) {
      return html
        .replaceAll("%BRAND_NAME%", NAME)
        .replaceAll("%BRAND_TAGLINE%", TAGLINE);
    },
  };
}

export default defineConfig({
  build: {
    outDir: "dist/client",
    /* one page per product, and the company's home (2026-11-14) */
    rollupOptions: {
      input: { main: page("index"), platform: page("platform"), agentbox: page("agentbox"), forsikring: page("forsikring") },
    },
  },
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
    warmup: {
      clientFiles: ["./src/site/site.js"],
    },
  },
  plugins: [react(), brandHtml()],
});
