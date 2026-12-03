/* ============================================================================
 *  scripts/og-images.mjs — social preview cards (1200x630) for every route
 *
 *  Added 2026-12-03. Called from scripts/prerender.mjs after `vite build`,
 *  with dist/ served by scripts/static-server.mjs. For each route it renders
 *  a branded card in headless Chromium (Playwright, already used for the body
 *  snapshot) and writes dist/og/<ogKey>.jpg. The card shows the route's
 *  `og` descriptor from scripts/seo-config.mjs: eyebrow label, title, an
 *  optional headline result, and an image (case study / industry photo in
 *  greyscale, or the brand pattern).
 *
 *  Non-fatal: returns the set of keys it wrote. prerender.mjs falls back to
 *  /og-image.png for any route whose card is missing.
 *
 *  LinkedIn, X, Slack, WhatsApp and Facebook all read og:image; 1200x630
 *  JPEG under 300 KB works everywhere.
 * ========================================================================== */
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const W = 1200;
const H = 630;

function esc(s = "") {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function titleSize(t) {
  const n = t.length;
  if (n <= 40) return 60;
  if (n <= 60) return 54;
  if (n <= 80) return 46;
  return 40;
}

function cardHtml(og) {
  const stat = og.stat
    ? `<div class="stat"><span class="bar"></span><span class="v">${esc(og.stat.value)}</span><span class="l">${esc(og.stat.label)}</span></div>`
    : "";
  return `
  <div class="card">
    <div class="left">
      <img class="logo" src="/brand/logo-primary.png" alt="" />
      <div class="body">
        <p class="eyebrow"><span class="dot"></span>${esc(og.eyebrow)}</p>
        <h1 style="font-size:${titleSize(og.title)}px">${esc(og.title)}</h1>
        ${stat}
      </div>
      <p class="foot">inclinedplane.com</p>
    </div>
    <div class="right ${og.photo ? "photo" : "pattern"}"><img src="${esc(og.image)}" alt="" /></div>
  </div>`;
}

const CSS = `
@font-face { font-family: "GSF"; src: url("/fonts/google-sans-flex.woff2") format("woff2"); font-weight: 100 1000; }
* { box-sizing: border-box; margin: 0; }
html, body { width: ${W}px; height: ${H}px; background: #fff; }
.card { width: ${W}px; height: ${H}px; display: grid; grid-template-columns: 1fr 430px; border-top: 10px solid #f47920; font-family: "GSF", Arial, sans-serif; color: #000; }
.left { display: flex; flex-direction: column; padding: 48px 52px 40px 64px; min-width: 0; }
.logo { height: 38px; width: auto; align-self: flex-start; }
.body { margin-top: auto; margin-bottom: auto; padding-top: 18px; }
.eyebrow { display: flex; align-items: center; gap: 12px; font: 500 17px/1.3 ui-monospace, "SFMono-Regular", Menlo, "DejaVu Sans Mono", monospace; letter-spacing: 0.08em; text-transform: uppercase; color: #3a3a3a; }
.dot { width: 11px; height: 11px; background: #f47920; flex: none; }
h1 { margin-top: 22px; font-weight: 600; line-height: 1.07; letter-spacing: -0.025em; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
.stat { margin-top: 28px; display: flex; align-items: baseline; gap: 16px; }
.stat .bar { width: 6px; height: 34px; background: #f47920; align-self: center; flex: none; }
.stat .v { font-size: 40px; font-weight: 600; letter-spacing: -0.02em; white-space: nowrap; }
.stat .l { font-size: 19px; line-height: 1.3; color: #3a3a3a; }
.foot { font-size: 19px; font-weight: 500; color: #3a3a3a; }
.right { position: relative; overflow: hidden; background: #141414; }
.right img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.right.photo img { filter: grayscale(1) contrast(1.05); }
.right.pattern img { object-position: 62% 50%; }
`;

/**
 * @param {Array} routes  RouteSEO[] from getRoutes() (needs ogKey + og)
 * @param {{ baseUrl: string, distDir: string, log?: Function }} opts
 * @returns {Promise<Set<string>>} keys written
 */
export async function generateOgImages(routes, { baseUrl, distDir, log = console.log }) {
  const done = new Set();
  const { chromium } = await import("playwright");
  const outDir = join(distDir, "og");
  mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
    // Load a same-origin URL first so relative /fonts and /brand URLs resolve.
    await page.goto(`${baseUrl}/robots.txt`);
    await page.setContent(`<!doctype html><html><head><style>${CSS}</style></head><body><div id="root"></div></body></html>`);
    await page.evaluate(() => document.fonts.load('600 40px "GSF"'));
    for (const r of routes) {
      try {
        await page.evaluate(
          async (html) => {
            const root = document.getElementById("root");
            root.innerHTML = html;
            await Promise.all([...root.querySelectorAll("img")].map((i) => i.decode().catch(() => {})));
            await document.fonts.ready;
          },
          cardHtml(r.og),
        );
        await page.screenshot({ path: join(outDir, `${r.ogKey}.jpg`), type: "jpeg", quality: 86, clip: { x: 0, y: 0, width: W, height: H } });
        done.add(r.ogKey);
      } catch (err) {
        log(`[og] ✗ ${r.path}: ${err?.message ?? err}`);
      }
    }
  } finally {
    await browser.close();
  }
  log(`[og] ${done.size}/${routes.length} social cards written to dist/og/`);
  return done;
}
