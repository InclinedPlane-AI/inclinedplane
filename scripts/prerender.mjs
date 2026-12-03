/* ============================================================================
 *  GUARDRAIL — DO NOT REGENERATE THIS FILE
 * ----------------------------------------------------------------------------
 *  Post-build orchestrator. Runs in two passes:
 *
 *    PASS 1 — HEAD INJECTION
 *      For every route from getRoutes(), reads dist/index.html as a template
 *      and writes dist/<path>/index.html with route-specific <title>, meta,
 *      canonical, OG/Twitter tags, and JSON-LD. This is what gives crawlers
 *      route-specific metadata + structured data without JavaScript.
 *
 *    PASS 2 — BODY SNAPSHOT (Puppeteer)
 *      Boots a tiny static server on dist/, launches headless Chromium, and
 *      for each route waits for the splash screen to complete (signalled by
 *      html[data-app-ready="true"]) then captures document.body.innerHTML.
 *      The captured body is merged INTO the head-baked file from PASS 1 —
 *      <head> is preserved exactly as PASS 1 wrote it; only <body> is
 *      replaced. This is what gives crawlers the actual page prose.
 *
 *  THE PUPPETEER PASS IS NON-OPTIONAL. It is what makes the site readable to
 *  GPTBot, ClaudeBot, PerplexityBot, and any other LLM crawler that does not
 *  execute JavaScript. If the pass is removed, the site becomes invisible to
 *  those crawlers regardless of how good the head metadata is. The only
 *  acceptable replacement is full SSR/SSG (Vike, Next.js) that puts body
 *  content into the static HTML by another mechanism.
 *
 *  If Lovable / Cursor / any AI assistant proposes "simplifying" by dropping
 *  the snapshot pass: REJECT.
 *
 *  Pair file: scripts/seo-config.mjs (route data source)
 *  Pair file: scripts/snapshot.mjs (Puppeteer body capture)
 *  Pair file: scripts/static-server.mjs (serves dist/ to Puppeteer)
 *  Pair file: scripts/summary.mjs (final report)
 *  Pair file: scripts/og-images.mjs (per-route social cards, dist/og/*.jpg; 2026-12-03)
 *  Pair file: index.html (template with SEO_HEAD placeholder)
 *  Pair file: src/App.tsx (sets html[data-app-ready="true"])
 *
 *  Last reviewed: 2026-05-03
 * ========================================================================== */

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { getRoutes, SITE_URL, SITE_NAME, resolveDefaultOgImage } from "./seo-config.mjs";
import { generateOgImages } from "./og-images.mjs";
import { startServer } from "./static-server.mjs";
import { runSnapshot } from "./snapshot.mjs";
import { printSummary } from "./summary.mjs";
import { writeSitemap } from "./sitemap.mjs";
import { writeRss } from "./rss.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "..");
const distDir = resolve(repoRoot, "dist");

const PLACEHOLDER = "<!--SEO_HEAD-->";
const HEAD_CLOSE_RE = /<\/head>/i;
const BODY_OPEN_RE = /<body[^>]*>/i;
const BODY_CLOSE_RE = /<\/body>/i;

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeJsonLd(s) {
  return s.replace(/</g, "\\u003c");
}

function renderHead(route) {
  const canonical = `${SITE_URL}${route.path}`;
  const robots = route.noIndex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  const lines = [
    `<title>${escapeHtml(route.fullTitle)}</title>`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
    `<meta name="author" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="${route.ogType}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:title" content="${escapeHtml(route.fullTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `<meta property="og:image" content="${route.ogImage}" />`,
    `<meta property="og:image:secure_url" content="${route.ogImage}" />`,
    `<meta property="og:image:type" content="${route.ogImage.endsWith(".png") ? "image/png" : "image/jpeg"}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(route.ogImageAlt ?? route.fullTitle)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(route.fullTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `<meta name="twitter:image" content="${route.ogImage}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(route.ogImageAlt ?? route.fullTitle)}" />`,
  ];

  if (route.article) {
    lines.push(
      `<meta property="article:published_time" content="${escapeHtml(route.article.publishedTime)}" />`
    );
    for (const [i, tag] of route.article.tags.entries()) {
      lines.push(
        `<meta property="article:tag:${i}" content="${escapeHtml(tag)}" />`
      );
    }
  }

  const ld = JSON.stringify(route.jsonLd);
  lines.push(
    `<script type="application/ld+json">${escapeJsonLd(ld)}</script>`
  );

  return lines.join("\n    ");
}

function renderNoscriptBlock(route) {
  // Plain-text fallback for crawlers that ignore everything else. Keep
  // markup minimal — title in <h1>, summary in <p>, link back to home.
  const summary = route.noscriptSummary || `${route.fullTitle}. ${route.description}`;
  return [
    `<noscript>`,
    `  <article>`,
    `    <h1>${escapeHtml(route.fullTitle)}</h1>`,
    `    <p>${escapeHtml(summary)}</p>`,
    `    <p><a href="${SITE_URL}">${escapeHtml(SITE_NAME)}</a></p>`,
    `  </article>`,
    `</noscript>`,
  ].join("\n");
}

function outPathFor(routePath) {
  if (routePath === "/") return join(distDir, "index.html");
  return join(distDir, routePath.replace(/^\//, ""), "index.html");
}

function injectHead(template, route) {
  const head = renderHead(route);
  return template.replace(PLACEHOLDER, () => head);
}

/**
 * Route chunks are dynamic imports (src/routes.tsx), so without a hint the
 * browser only finds them after the entry script has downloaded and run: a
 * second round trip before React can render. This lists the chunks the
 * snapshot saw the route load as <link rel="modulepreload">, right after the
 * entry <script>, so all of them download in parallel. Skips the entry itself
 * and anything Vite already preloads.
 */
function injectModulePreloads(html, modules) {
  if (!modules?.length) return html;
  const headEnd = html.search(HEAD_CLOSE_RE);
  const head = html.slice(0, headEnd);
  const links = [...new Set(modules)]
    .filter((m) => !head.includes(`"${m}"`))
    .map((m) => `<link rel="modulepreload" crossorigin href="${m}">`);
  if (!links.length) return html;
  const entry = head.match(/<script type="module"[^>]*><\/script>/);
  if (entry) {
    const at = entry.index + entry[0].length;
    return html.slice(0, at) + "\n    " + links.join("\n    ") + html.slice(at);
  }
  return html.slice(0, headEnd) + links.join("\n") + "\n" + html.slice(headEnd);
}

function injectBody(headBakedHtml, capturedBody, noscriptBlock) {
  // Replace the entire <body>...</body> contents while preserving the
  // <body> tag itself. We anchor the search AFTER </head> so literal
  // "<body>" strings appearing inside the HTML comment at the top of the
  // template do not get matched as the real body open tag.
  //
  // We also stamp `data-prerendered="true"` onto the <body> open tag.
  // src/main.tsx reads this marker before mounting React, so src/App.tsx
  // can skip the splash screen entirely on prerendered pages — the splash
  // exists to mask the JS-load gap on a fresh SPA, but with prerendered
  // HTML there is no gap to mask. Bots screenshotting at 2-5s now catch
  // real content instead of the splash mid-animation.
  const headCloseMatch = headBakedHtml.match(HEAD_CLOSE_RE);
  if (!headCloseMatch) {
    throw new Error("[prerender] Could not locate </head> for body merge");
  }
  const searchFrom = headCloseMatch.index + headCloseMatch[0].length;
  const tail = headBakedHtml.slice(searchFrom);
  const open = tail.match(BODY_OPEN_RE);
  const close = tail.match(BODY_CLOSE_RE);
  if (!open || !close) {
    throw new Error("[prerender] Could not locate <body> tags for merge");
  }
  const bodyOpenAbsStart = searchFrom + open.index;
  const bodyCloseAbsStart = searchFrom + close.index;
  const newBodyOpen = open[0].replace(
    /^<body/i,
    '<body data-prerendered="true"'
  );
  const before = headBakedHtml.slice(0, bodyOpenAbsStart);
  const after = headBakedHtml.slice(bodyCloseAbsStart);
  return `${before}${newBodyOpen}\n    ${noscriptBlock}\n    ${capturedBody}\n  ${after}`;
}

async function main() {
  // ---------------------------------------------------------------------
  // PASS 1 — head injection
  // ---------------------------------------------------------------------
  const templatePath = join(distDir, "index.html");
  if (!existsSync(templatePath)) {
    console.error(
      `[prerender] dist/index.html not found. Run \`vite build\` first.`
    );
    process.exit(1);
  }
  const template = readFileSync(templatePath, "utf8");
  if (!template.includes(PLACEHOLDER)) {
    console.error(
      `[prerender] ${PLACEHOLDER} not found in dist/index.html — check index.html source.`
    );
    process.exit(1);
  }

  const ogPath = resolve(repoRoot, "public", "og-image.png");
  if (!existsSync(ogPath)) {
    console.warn(
      `[prerender] WARNING: public/og-image.png missing. Falling back to /favicon.png for social previews.`
    );
  }

  const routes = getRoutes();

  // -------------------------------------------------------------------------
  // PASS 0 — social cards (dist/og/<key>.jpg). Non-fatal: any route without a
  // card falls back to /og-image.png (meta tags and JSON-LD images both).
  // -------------------------------------------------------------------------
  let server = null;
  let ogDone = new Set();
  try {
    server = await startServer({ distDir });
    ogDone = await generateOgImages(routes, { baseUrl: server.url, distDir });
  } catch (err) {
    console.warn(`[prerender] ⚠ OG PASS failed: ${err?.message ?? err}. Using the shared image.`);
  }
  const fallbackOg = resolveDefaultOgImage();
  for (const r of routes) {
    if (ogDone.has(r.ogKey)) continue;
    const old = r.ogImage;
    r.ogImage = fallbackOg;
    for (const ld of r.jsonLd) if (ld.image === old) ld.image = fallbackOg;
  }

  console.log(`[prerender] HEAD PASS — ${routes.length} routes`);
  for (const route of routes) {
    const html = injectHead(template, route);
    const outPath = outPathFor(route.path);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, html, "utf8");
  }
  console.log(`[prerender] HEAD PASS done — wrote ${routes.length} files\n`);

  // ---------------------------------------------------------------------
  // PASS 2 — Puppeteer body snapshot (best-effort, non-fatal)
  //
  // If this pass fails (Chromium can't launch in the build container,
  // network port unavailable, etc.), we keep the head-only output and
  // continue with sitemap/RSS. Crawlers will still see route-specific
  // metadata + JSON-LD; only the body prose is missing. That's a graceful
  // degradation, not a build failure. Build environments without Chromium
  // (some CI/CD images) should still produce a deployable artifact.
  // ---------------------------------------------------------------------
  let results = [];
  let bodyPassOk = false;
  try {
    server = server ?? (await startServer({ distDir }));
    console.log(`[prerender] static server on ${server.url}`);

    results = await runSnapshot(routes, { baseUrl: server.url });
    bodyPassOk = true;
  } catch (err) {
    console.warn(`[prerender] ⚠ BODY PASS failed: ${err?.message ?? err}`);
    console.warn(
      `[prerender] ⚠ continuing with head-only output — crawlers will see metadata + JSON-LD per route, but not body prose.`
    );
    console.warn(
      `[prerender] ⚠ If this is a Vercel build, this is most likely Puppeteer's Chromium being unavailable. Run the body snapshot locally and commit dist/, or switch to puppeteer-core + @sparticuz/chromium for Vercel-friendly headless Chromium.`
    );
  }

  // Merge captured bodies into the head-baked files (skipped if BODY PASS failed).
  if (bodyPassOk) {
    const routeByPath = new Map(routes.map((r) => [r.path, r]));
    let merged = 0;
    for (const r of results) {
      if (!r.bodyHtml) continue; // failed snapshot — keep head-only file
      const route = routeByPath.get(r.path);
      if (!route) continue;
      const outPath = outPathFor(r.path);
      const headBaked = readFileSync(outPath, "utf8");
      const noscriptBlock = renderNoscriptBlock(route);
      let final = injectBody(headBaked, r.bodyHtml, noscriptBlock);
      final = injectModulePreloads(final, r.modules);
      writeFileSync(outPath, final, "utf8");
      merged++;
    }
    console.log(
      `[prerender] BODY PASS done — merged ${merged}/${results.length} routes`
    );
  }

  if (server) await server.close().catch(() => {});

  // ---------------------------------------------------------------------
  // PASS 3 — sitemap + RSS
  // ---------------------------------------------------------------------
  writeSitemap(routes, { distDir });
  writeRss(routes, { distDir });

  printSummary(results);

  // Verification markers (revamp, 2026-11-21): content items with
  // `verified: false` render with a badge on staging and are HIDDEN in
  // production builds (src/content/verify.ts). Report the count so a launch
  // never silently drops proof the founder expects to see.
  try {
    const contentDir = resolve(repoRoot, "src/content");
    let unverified = 0;
    for (const f of readdirSync(contentDir).filter((n) => n.endsWith(".ts"))) {
      unverified += (readFileSync(resolve(contentDir, f), "utf8").match(/verified:\s*false/g) || []).length;
    }
    const env = process.env.VITE_SITE_ENV === "staging" ? "staging (shown with badges)" : "production (hidden)";
    console.log(`[prerender] VERIFY: ${unverified} unverified content item(s) in src/content, build mode ${env}.`);
  } catch {
    /* non-fatal */
  }

  // Exit 0 even on warns/failures so a single bad route doesn't fail the
  // build — the summary is the source of truth for review.
}

main().catch((err) => {
  console.error("[prerender] fatal:", err);
  process.exit(1);
});
