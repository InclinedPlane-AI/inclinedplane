import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { getRoutes } from "./scripts/seo-config.mjs";

/**
 * `virtual:seo-routes`: per-route title, description, social image and
 * robots flag from scripts/seo-config.mjs (the build-time source of truth),
 * so SEOHead sets the same values in the browser that prerender bakes into
 * the HTML. Added 2026-12-03.
 */
function seoRoutes() {
  const id = "virtual:seo-routes";
  const resolved = "\0" + id;
  return {
    name: "seo-routes",
    resolveId(source: string) {
      return source === id ? resolved : undefined;
    },
    load(source: string) {
      if (source !== resolved) return undefined;
      const map = Object.fromEntries(
        getRoutes().map((r: { path: string; fullTitle: string; description: string; ogImage: string; noIndex: boolean }) => [
          r.path,
          { title: r.fullTitle, description: r.description, image: r.ogImage, noIndex: r.noIndex },
        ]),
      );
      return `export default ${JSON.stringify(map)};`;
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), seoRoutes(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
