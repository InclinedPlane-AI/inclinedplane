/**
 * Case study photos (Mohan, 2026-12-03). Files in public/case-studies/ as
 * <id>-800.webp and <id>-1600.webp. All from Unsplash under the free Unsplash
 * License (never Unsplash+); `source` keeps the original page. Rules: no
 * people, no visible logos, nothing that identifies the anonymised client or a
 * specific place; the subject matches the industry and the kind of work, never
 * the client's own product. Shown in greyscale. A case study without an entry
 * here shows its brand visual (CaseVisual) instead.
 */
export interface CaseImage {
  alt: string;
  source: string;
  /** CSS object-position for tight crops (cards 16:7, page banners wider). */
  position?: string;
}

export const caseStudyImages: Record<string, CaseImage> = {
  "erp-unification": { alt: "Aerial view of a looping highway ramp merging into a multi-lane motorway beside a river", source: "https://unsplash.com/photos/40lOEmDssF8" },
  "gov-ai-pilots-to-product": { alt: "Close-up of a white stone Ionic column capital against a plain ashlar wall", source: "https://unsplash.com/photos/KL6y557DX8w", position: "50% 25%" },
  "governed-finance-semantic-layer": { alt: "White staircase with a geometric railing seen through a gridded glass facade", source: "https://unsplash.com/photos/uyBsI6HuQZA" },
  "global-lead-time": { alt: "Tall pallet racking stocked with boxes on both sides of a long warehouse aisle", source: "https://unsplash.com/photos/wHfvgx506PM" },
  "fmcg-edible-oil": { alt: "Row of sunflowers in a field at dusk under a soft sky", source: "https://unsplash.com/photos/-RUyg_gBZi4" },
  "retail-manufacturing-chain": { alt: "Looking up through a tiled multi-storey atrium to a coffered skylight ceiling", source: "https://unsplash.com/photos/avT9dYK-9rE" },
  "engine-demand-forecast": { alt: "Close-up of steel tubing, bolts and fittings on an engine casing", source: "https://unsplash.com/photos/8EJjrMP5d1I" },
  "capital-equipment": { alt: "Steel gantry crane beams and legs against an overcast sky", source: "https://unsplash.com/photos/JO_ke-LTclM" },
  "ecom-inventory": { alt: "Plain cardboard boxes moving on curved roller conveyors in a fulfilment centre", source: "https://unsplash.com/photos/h2rWePLKxvs" },
  "pharma-sales-bi": { alt: "Full frame of white oval tablets piled together", source: "https://unsplash.com/photos/8ztH-7lj8ag" },
  "pharma-mnc": { alt: "Clear laboratory flasks and beakers with liquid on a plain pale background", source: "https://unsplash.com/photos/Y_mNCKscZC4" },
  "energy-audit": { alt: "Three wind turbines against a dark sky, shot from below", source: "https://unsplash.com/photos/2dCdOoYDjOQ", position: "50% 30%" },
  "solar-bi": { alt: "Close-up of solar panel cells and an aluminium mounting rail", source: "https://unsplash.com/photos/Y-4LPhF4giI" },
  "ev-battery-predictive": { alt: "Charging cable plugged into an electric car's illuminated charging port", source: "https://unsplash.com/photos/xJLsHl0hIik" },
  "ev-fleet-scheduling": { alt: "Long-exposure light trails on a curving road at night in fog", source: "https://unsplash.com/photos/pIPu-2fyKns" },
  "vc-edtech": { alt: "Quiet modern reading room with floor-to-ceiling lit bookshelves and a glass display table", source: "https://unsplash.com/photos/TQ8ICns1tgE" },
  "cultural-heritage": { alt: "White geometric lattice facade with Islamic star pattern against a clear sky", source: "https://unsplash.com/photos/-uEWfcV8DLg" },
};

export function caseImageProps(id: string) {
  const img = caseStudyImages[id];
  if (!img) return null;
  const base = `/case-studies/${id}`;
  return { src: `${base}-1600.webp`, srcSet: `${base}-800.webp 800w, ${base}-1600.webp 1600w`, alt: img.alt, style: img.position ? { objectPosition: img.position } : undefined };
}
