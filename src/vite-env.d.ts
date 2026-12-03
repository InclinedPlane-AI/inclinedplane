/// <reference types="vite/client" />

/** Build-time SEO values per route (vite.config.ts → scripts/seo-config.mjs). */
declare module "virtual:seo-routes" {
  const routes: Record<string, { title: string; description: string; image: string; noIndex: boolean }>;
  export default routes;
}
