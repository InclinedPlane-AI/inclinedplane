/**
 * Industries (brief §3.1, §7.8). Financial services removed. With the
 * `leadVertical` flag on, manufacturing and distribution leads.
 */
import type { StepId } from "./capabilities";

export interface Industry {
  id: string;
  name: string;
  short: string; // founder's one-liner
  problems: string[];
  steps: StepId[];
  caseStudyIds: string[];
  /**
   * Section photo (Mohan, 2026-12-03: industries get quiet photography, case
   * studies get brand visuals). Files in public/industries/ at 800 and 1600
   * wide, WebP. All from Unsplash under the Unsplash License (free for
   * commercial use, no attribution required); `source` keeps the original
   * page. No people, no visible brand logos. Shown in greyscale.
   */
  image: { name: string; alt: string; source: string };
}

export const industries: Industry[] = [
  {
    id: "manufacturing",
    name: "Manufacturing and distribution",
    short: "Many plants, many ERPs, one view of operations and margin.",
    problems: [
      "Acquisitions leave every operating company on its own ERP, with its own customer and product codes.",
      "Group reporting depends on regional teams reconciling spreadsheets before every review.",
      "SAP ECC end-of-maintenance forces platform decisions before the data is understood.",
      "Copilot and other agents arrive on master data nobody has reconciled.",
    ],
    steps: ["build", "contextualize", "enable"],
    caseStudyIds: ["erp-unification", "governed-finance-semantic-layer", "global-lead-time", "engine-demand-forecast", "capital-equipment"],
    image: { name: "manufacturing", alt: "Inside a steel mill: overhead cranes and gantries in warm light", source: "https://unsplash.com/photos/SLIFI67jv5k" },
  },
  {
    id: "fmcg",
    name: "FMCG",
    short: "Supply, distribution and sales data joined up for faster decisions.",
    problems: [
      "Primary sales sit in the ERP, secondary sales in the distributor system and field activity in another app.",
      "Scheme and promotion rules are calculated by hand across distributor tiers.",
      "Sales leaders can't see fulfillment, route adherence and field productivity in one place.",
    ],
    steps: ["build", "activate"],
    caseStudyIds: ["fmcg-edible-oil", "retail-manufacturing-chain"],
    image: { name: "fmcg", alt: "Bottles moving along a bottling line", source: "https://unsplash.com/photos/Xlc8HG_FB2k" },
  },
  {
    id: "energy",
    // Renamed from "Energy and utilities" by the founder, 2026-12-09; EV case studies added (they also stay under Logistics).
    name: "Energy & sustainability",
    short: "Plant, clean-energy project and EV fleet data brought together for reliable planning.",
    problems: [
      "Decades of asset and maintenance records live in formats no current system reads.",
      "Equipment losses are found after the fact instead of predicted.",
      "Project, procurement and construction data for solar builds never meet in one view.",
      "EV battery telemetry streams in real time while scheduling and reporting run on yesterday's data.",
    ],
    steps: ["build", "activate"],
    caseStudyIds: ["energy-audit", "solar-bi", "ev-battery-predictive", "ev-fleet-scheduling"],
    image: { name: "energy", alt: "Rows of solar panels stretching to the horizon", source: "https://unsplash.com/photos/hYfOeNvDXWg" },
  },
  {
    // Added by the founder, 2026-12-09. Problems drawn only from the two public-sector case studies.
    id: "government",
    name: "Government and public sector",
    short: "Answers officers can check, on data that stays on government servers.",
    problems: [
      "Promising AI pilots get rebuilt for every department and never become one product.",
      "Data has to stay on government servers, and each officer may see only their own area.",
      "Officers need answers they can check, with a record of every question asked.",
      "Decisions on public sites and services rest on precedent, not on population and access data.",
    ],
    steps: ["build", "contextualize", "enable", "activate"],
    caseStudyIds: ["gov-ai-pilots-to-product", "cultural-heritage"],
    image: { name: "government", alt: "A sunlit colonnade of fluted stone columns outside a civic building", source: "https://unsplash.com/photos/zCuUvqeQ9Mg" },
  },
  {
    id: "logistics",
    name: "Logistics and supply chain",
    short: "Inventory, routes and orders in one view, refreshed through the day.",
    problems: [
      "Inventory ageing and purchase orders are reviewed weeks after the decisions that caused them.",
      "Scheduling has to respect constraints a spreadsheet can't hold.",
      "Telemetry arrives in real time while reporting runs overnight.",
    ],
    steps: ["build", "activate"],
    caseStudyIds: ["ecom-inventory", "ev-fleet-scheduling", "ev-battery-predictive"],
    image: { name: "logistics", alt: "Aerial view of stacked shipping containers at a port", source: "https://unsplash.com/photos/37mW7MvAOvU" },
  },
  {
    id: "retail",
    name: "Retail",
    short: "Sales, stock and store data unified for faster replenishment.",
    problems: [
      "Dealer and store performance is visible only in weekly reports.",
      "At-risk dealers are noticed after the revenue has moved.",
      "Product mix decisions are made without basket-level evidence.",
    ],
    steps: ["build", "activate"],
    caseStudyIds: ["retail-manufacturing-chain", "ecom-inventory"],
    image: { name: "retail", alt: "A minimal clothing store with rails, a paper lamp and a brick wall", source: "https://unsplash.com/photos/qDBxfh5Idak" },
  },
];

/** srcset helper for an industry photo. */
export function industryImage(ind: Industry) {
  const base = `/industries/${ind.image.name}`;
  return { src: `${base}-1600.webp`, srcSet: `${base}-800.webp 800w, ${base}-1600.webp 1600w`, alt: ind.image.alt };
}
