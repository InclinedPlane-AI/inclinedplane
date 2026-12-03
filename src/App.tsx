import { useState, useEffect, useCallback, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import CookieConsent from "./components/CookieConsent";
import SplashScreen from "./components/SplashScreen";
import ScrollToTop from "./components/ScrollToTop";
import { BookingProvider } from "./components/site/booking/BookingProvider";
import { pageRoutes, pages, prefetchAllRoutes } from "./routes";

const queryClient = new QueryClient();

// GUARDRAIL — DO NOT REMOVE. When scripts/prerender.mjs bakes a route's
// body into static HTML, it stamps `data-prerendered="true"` on <body>;
// src/main.tsx propagates that to <html> before React mounts. We read it
// here via useState's lazy initializer to start with splashDone=true on
// prerendered pages, so SplashScreen never mounts. The splash exists to
// mask the JS-load gap on a fresh SPA — with prerendered HTML there's no
// gap to mask, and showing the splash makes bot screenshots (Google Rich
// Results, LinkedIn previews, Lighthouse) catch the splash mid-animation
// instead of real content. In dev mode the marker is absent and the
// splash renders normally. Last reviewed: 2026-05-03.
const wasPrerendered = (): boolean =>
  typeof document !== "undefined" && document.documentElement.getAttribute("data-prerendered") === "true";

const App = () => {
  const [contentReady, setContentReady] = useState<boolean>(wasPrerendered);
  const [splashDone, setSplashDone] = useState<boolean>(wasPrerendered);

  useEffect(() => {
    const markReady = () => setContentReady(true);
    if (document.readyState === "complete") {
      markReady();
    } else {
      window.addEventListener("load", markReady);
      return () => window.removeEventListener("load", markReady);
    }
  }, []);

  // GUARDRAIL — DO NOT REMOVE. Build-time signal consumed by
  // scripts/snapshot.mjs (Puppeteer waits on html[data-app-ready="true"]
  // before capturing body HTML). Behaviourally inert at runtime; removing it
  // breaks crawler-visibility prerender. Last reviewed 2026-05-03.
  useEffect(() => {
    if (splashDone) {
      document.documentElement.setAttribute("data-app-ready", "true");
      prefetchAllRoutes(); // other page chunks, in the background (src/routes.tsx)
    }
  }, [splashDone]);

  const handleSplashComplete = useCallback(() => setSplashDone(true), []);

  return (
    <>
      {!splashDone && <SplashScreen contentReady={contentReady} onComplete={handleSplashComplete} />}
      <div style={splashDone ? undefined : { visibility: "hidden", position: "fixed" }} aria-hidden={!splashDone}>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <ScrollToTop />
              <BookingProvider>
              <CookieConsent />
              <AnimatePresence mode="wait">
                <Suspense fallback={null}>
                  <Routes>
                    <Route path="/services" element={<Navigate to="/capabilities" replace />} />
                    <Route path="/inclever" element={<Navigate to="/products/inclever" replace />} />
                    <Route path="/learn/what-is-context-engineering" element={<Navigate to="/context-engineering" replace />} />
                    {pageRoutes.map(([path, { Component }]) => (
                      <Route key={path} path={path} element={<Component />} />
                    ))}
                    <Route path="*" element={<pages.NotFound.Component />} />
                  </Routes>
                </Suspense>
              </AnimatePresence>
              </BookingProvider>
            </BrowserRouter>
            <Analytics />
            <SpeedInsights />
          </TooltipProvider>
        </QueryClientProvider>
      </div>
    </>
  );
};

export default App;
