/**
 * Revamp metadata for the existing case studies (src/data/caseStudies.ts and
 * caseStudyDetails.ts stay the source of the stories themselves, and
 * scripts/seo-config.mjs parses them — don't change their shape).
 *
 * - steps: which of the four capabilities the work shows (editorial call;
 *   delivery leads should correct these). `stepsVerified: false` marks a tag the
 *   brief proposes but the founder hasn't approved.
 * - title: outcome-led, plain-language title used by the redesign.
 * - headline: the one result shown on cards.
 * - featured: shown large on home and at the top of /case-studies.
 * - region: shown only where known and safe to say.
 */
import type { StepId } from "./capabilities";

export interface CaseStudyMeta {
  id: string;
  title: string;
  /** Shorter <title> for search results when `title` runs past ~65 chars (the page h1 keeps `title`). */
  seoTitle?: string;
  /** Homepage featured card only: overrides `title` and the summary there. */
  homeTitle?: string;
  homeSummary?: string;
  steps: StepId[];
  /** Proposed extra step tags awaiting approval. */
  proposedSteps?: StepId[];
  headline: { value: string; label: string };
  secondary?: { value: string; label: string };
  region?: string;
  featured?: boolean;
  order: number;
}

export const caseStudyMeta: Record<string, CaseStudyMeta> = {
  "erp-unification": {
    id: "erp-unification",
    title: "Eight ERPs, fifteen countries, one sales model.",
    homeSummary:
      "How we rebuilt a single-ERP Azure platform so 15 operating companies in 15 countries, on 8 different ERP types, feed one canonical sales model. The client named it its highest-impact program at its town hall; Asia, the Americas and new data domains are planned for 2027.",
    steps: ["build", "contextualize"],
    headline: { value: "8 → 1", label: "ERP types in one sales model, across 15 countries" },
    secondary: { value: "2–3 wks", label: "To onboard an operating company" },
    region: "EMEA",
    featured: true,
    order: 1,
  },
  "gov-ai-pilots-to-product": {
    id: "gov-ai-pilots-to-product",
    title: "Three government AI pilots turned into one product officers can check.",
    seoTitle: "Three government AI pilots turned into one product",
    homeTitle: "Government AI pilots made into one product.",
    homeSummary:
      "How one embedded engineer turned three copy-and-patch pilots into a single conversational analytics product in six weeks, with answers officers can check and data that stays on government servers.",
    steps: ["build", "contextualize", "enable"],
    headline: { value: "92%", label: "Questions understood on a held-out test" },
    secondary: { value: "6 wks", label: "Three pilots to one product" },
    region: "India",
    featured: true,
    order: 2,
  },
  "governed-finance-semantic-layer": {
    id: "governed-finance-semantic-layer",
    title: "Hidden finance logic turned into a governed layer an AI assistant can use.",
    seoTitle: "Hidden finance logic turned into a governed AI layer",
    // Homepage card only (founder, 2026-12-02); the case study page keeps the title above.
    homeTitle: "Finance metrics made safe for AI.",
    homeSummary:
      "How a manufacturer moved finance logic out of dashboards into a governed semantic layer, so AI answers match the books.",
    steps: ["contextualize", "enable"],
    headline: { value: "20", label: "Finance metrics, each with evidence" },
    secondary: { value: "134", label: "Audit rules from the layer" },
    region: "India",
    // Featured until 2026-12-03, when the government AI case study took the second slot.
    order: 2.2,
  },
  "global-lead-time": {
    id: "global-lead-time",
    title: "One lead time, in calendar days, for every sales company across four supply sites.",
    seoTitle: "One lead time across four supply sites",
    steps: ["build"],
    proposedSteps: ["contextualize"],
    headline: { value: "4 → 1", label: "Supply sites, one report" },
    secondary: { value: "~85%", label: "Faster model refresh" },
    region: "EMEA and South America",
    order: 2.5,
  },
  "fmcg-edible-oil": {
    id: "fmcg-edible-oil",
    title: "An edible oil producer gets supply and delivery data working as one.",
    seoTitle: "Edible oil producer: supply and delivery data as one",
    steps: ["build", "activate"],
    headline: { value: "27%", label: "Faster order turnaround" },
    secondary: { value: "+25%", label: "Route adherence" },
    region: "India",
    order: 2.7,
  },
  "retail-manufacturing-chain": {
    id: "retail-manufacturing-chain",
    title: "A national retail and manufacturing chain moves from weekly spreadsheets to daily decisions.",
    seoTitle: "Retail chain moves from weekly spreadsheets to daily decisions",
    steps: ["build", "activate"],
    headline: { value: "30%", label: "Senior reporting time freed" },
    order: 3,
  },
  "engine-demand-forecast": {
    id: "engine-demand-forecast",
    title: "Engine demand forecasts that feed production planning directly.",
    steps: ["activate"],
    headline: { value: "17%", label: "Inventory cost cut" },
    order: 4,
  },
  "capital-equipment": {
    id: "capital-equipment",
    title: "A capital equipment manufacturer lays its data foundation ahead of growth.",
    seoTitle: "Capital equipment maker lays its data foundation",
    steps: ["build"],
    headline: { value: "100%", label: "ERP adoption visible in real time" },
    order: 5,
  },
  "ecom-inventory": {
    id: "ecom-inventory",
    title: "Inventory ageing and purchase orders across hundreds of thousands of SKUs.",
    seoTitle: "Inventory ageing across hundreds of thousands of SKUs",
    steps: ["build", "activate"],
    headline: { value: "24%", label: "Fewer stock-outs" },
    secondary: { value: "17%", label: "Inventory value cut" },
    order: 6,
  },
  "pharma-sales-bi": {
    id: "pharma-sales-bi",
    title: "A pharmaceutical sales force replaces weekly Excel reporting with automated BI.",
    seoTitle: "Pharma sales force: weekly Excel to automated BI",
    steps: ["build", "activate"],
    headline: { value: "100%", label: "Weekly reporting automated" },
    order: 7,
  },
  "pharma-mnc": {
    id: "pharma-mnc",
    title: "Sales ERP data turned into operational, tactical and strategic views for a pharmaceutical MNC.",
    seoTitle: "Pharmaceutical MNC: sales ERP data turned into decisions",
    steps: ["build", "activate"],
    headline: { value: "Daily", label: "Sales steering, up from monthly reviews" },
    order: 8,
  },
  "energy-audit": {
    id: "energy-audit",
    title: "Thirty years of energy and maintenance data, used to catch failures early.",
    seoTitle: "30 years of energy data used to catch failures early",
    steps: ["build", "activate"],
    headline: { value: "30+ yrs", label: "Data consolidated" },
    order: 9,
  },
  "solar-bi": {
    id: "solar-bi",
    title: "Project delays and supplier dependencies made visible for a solar infrastructure business.",
    seoTitle: "Solar project delays and supplier dependencies made visible",
    steps: ["build", "activate"],
    headline: { value: "Hours → mins", label: "Project review preparation" },
    order: 10,
  },
  "ev-battery-predictive": {
    id: "ev-battery-predictive",
    title: "Predicting EV battery failures from fleet telemetry.",
    steps: ["activate"],
    headline: { value: "98%+", label: "Classifier accuracy" },
    order: 11,
  },
  "ev-fleet-scheduling": {
    id: "ev-fleet-scheduling",
    title: "Battery-aware scheduling for an electric cab fleet.",
    steps: ["activate"],
    headline: { value: "100%", label: "Battery-aware trip assignments" },
    order: 12,
  },
  "vc-edtech": {
    id: "vc-edtech",
    title: "A venture-funded education company gets its first reliable BI foundation.",
    seoTitle: "An edtech company's first reliable BI foundation",
    steps: ["build", "activate"],
    headline: { value: "Weeks → mins", label: "Board and investor reporting" },
    order: 13,
  },
  "cultural-heritage": {
    id: "cultural-heritage",
    title: "Evidence-based planning for cultural sites in the Middle East.",
    steps: ["activate"],
    headline: { value: "4", label: "Data layers behind every site decision" },
    region: "Middle East",
    order: 14,
  },
};
