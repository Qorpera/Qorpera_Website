import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { NAME, TAGLINE } from "./src/brand.js";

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
