/**
 * Route table with per-page code splitting (2026-12-03).
 *
 * Each page is its own chunk, so a visitor downloads only the page they open.
 * Two details keep this invisible:
 *
 * 1. `preloadRoute(pathname)` runs in src/main.tsx BEFORE React renders, so
 *    the current page's chunk is already loaded and the prerendered HTML is
 *    replaced with the same content, with no blank Suspense frame (which
 *    would hurt LCP/CLS and break the prerender snapshot).
 * 2. `lazyPage` returns a synchronous thenable once the module is cached;
 *    React 18's lazy() then resolves without suspending.
 *
 * After the page is idle, `prefetchAllRoutes()` loads the other chunks in the
 * background so client-side navigation stays instant.
 */
import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import { matchPath } from "react-router-dom";

type Loader = () => Promise<{ default: ComponentType<unknown> }>;

interface LazyPage {
  Component: LazyExoticComponent<ComponentType<unknown>>;
  load: () => Promise<unknown>;
}

function lazyPage(loader: Loader): LazyPage {
  let mod: { default: ComponentType<unknown> } | undefined;
  let pending: Promise<{ default: ComponentType<unknown> }> | undefined;
  const load = () => (pending ??= loader().then((m) => (mod = m)));
  const Component = lazy(() =>
    mod
      ? // Synchronous thenable: React resolves the lazy component in the same render.
        ({ then: (resolve: (m: { default: ComponentType<unknown> }) => void) => resolve(mod!) } as unknown as Promise<{ default: ComponentType<unknown> }>)
      : load(),
  );
  return { Component, load };
}

const p = (loader: () => Promise<{ default: ComponentType<never> }>) => lazyPage(loader as unknown as Loader);

export const pages = {
  Index: p(() => import("./pages/Index")),
  Thesis: p(() => import("./pages/Thesis")),
  Assessment: p(() => import("./pages/Assessment")),
  ThankYou: p(() => import("./pages/ThankYou")),
  ContextEngineering: p(() => import("./pages/ContextEngineering")),
  Insights: p(() => import("./pages/Insights")),
  Resources: p(() => import("./pages/Resources")),
  ReadinessChecklist: p(() => import("./pages/ReadinessChecklist")),
  Learn: p(() => import("./pages/Learn")),
  LearnArticle: p(() => import("./pages/LearnArticle")),
  Capabilities: p(() => import("./pages/Capabilities")),
  CapabilityPage: p(() => import("./pages/CapabilityPage")),
  Products: p(() => import("./pages/Products")),
  ProductPipelineIQ: p(() => import("./pages/ProductPipelineIQ")),
  ProductInclever: p(() => import("./pages/ProductInclever")),
  Industries: p(() => import("./pages/Industries")),
  CaseStudies: p(() => import("./pages/CaseStudies")),
  CaseStudyDetail: p(() => import("./pages/CaseStudyDetail")),
  About: p(() => import("./pages/About")),
  Blogs: p(() => import("./pages/Blogs")),
  BlogPost: p(() => import("./pages/BlogPost")),
  Careers: p(() => import("./pages/Careers")),
  Referral: p(() => import("./pages/Referral")),
  Contact: p(() => import("./pages/Contact")),
  PrivacyPolicy: p(() => import("./pages/PrivacyPolicy")),
  Terms: p(() => import("./pages/Terms")),
  CookiePolicy: p(() => import("./pages/CookiePolicy")),
  NotFound: p(() => import("./pages/NotFound")),
};

/** Path → page, in the order React Router matches them (redirects live in App.tsx). */
export const pageRoutes: [path: string, page: LazyPage][] = [
  ["/", pages.Index],
  ["/thesis", pages.Thesis],
  ["/assessment", pages.Assessment],
  ["/assessment/thank-you", pages.ThankYou],
  ["/context-engineering", pages.ContextEngineering],
  ["/insights", pages.Insights],
  ["/resources", pages.Resources],
  ["/readiness-checklist", pages.ReadinessChecklist],
  ["/learn", pages.Learn],
  ["/learn/:slug", pages.LearnArticle],
  ["/capabilities", pages.Capabilities],
  ["/capabilities/:slug", pages.CapabilityPage],
  ["/products", pages.Products],
  ["/products/pipelineiq", pages.ProductPipelineIQ],
  ["/products/inclever", pages.ProductInclever],
  ["/industries", pages.Industries],
  ["/case-studies", pages.CaseStudies],
  ["/case-studies/:slug", pages.CaseStudyDetail],
  ["/about", pages.About],
  ["/blog", pages.Blogs],
  ["/blog/:slug", pages.BlogPost],
  ["/careers", pages.Careers],
  ["/referral", pages.Referral],
  ["/contact", pages.Contact],
  ["/privacy", pages.PrivacyPolicy],
  ["/terms", pages.Terms],
  ["/cookies", pages.CookiePolicy],
];

/** Load the chunk for `pathname` (falls back to NotFound). Never rejects. */
export function preloadRoute(pathname: string): Promise<unknown> {
  const hit = pageRoutes.find(([path]) => matchPath({ path, end: true }, pathname));
  return (hit ? hit[1] : pages.NotFound).load().catch(() => undefined);
}

/**
 * Load every page chunk in the background: after the window `load` event, a
 * short pause and an idle slot, so it never competes with the first paint.
 * Skipped on Save-Data or 2G connections (chunks then load on navigation).
 */
export function prefetchAllRoutes() {
  const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? "")) return;
  const run = () => Object.values(pages).forEach((pg) => pg.load().catch(() => undefined));
  const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  const schedule = () => setTimeout(() => (ric ? ric(run, { timeout: 5000 }) : run()), 3000);
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
}
