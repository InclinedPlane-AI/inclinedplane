/**
 * Client logos ("Trusted by"). List supplied by the founder on 2026-11-22.
 *
 * Logos were taken from each company's own website or supplied by Mohan's
 * team (2026-11-22). Supplied files were low-resolution rasters, so they were
 * traced to single-colour SVG silhouettes (the band renders every logo as a
 * uniform white mark anyway).
 *
 * `verified: true`: permission to show every logo below was confirmed by
 * Mohan's team on 2026-11-22. A new client starts as `verified: false`
 * (staging badge, hidden in production) until its permission is on file.
 *
 * `logo: null` = we couldn't identify the company's official site/logo with
 * confidence; staging shows a "logo file needed" tile, production skips it.
 * Drop the file in public/clients/ and set the path.
 *
 * `height` balances optical weight: wide wordmarks render shorter, stacked
 * marks taller. Never link a logo to an anonymized case study (that would
 * de-anonymize it).
 */
import type { Verifiable } from "./verify";

export interface Client extends Verifiable {
  name: string;
  logo: string | null;
  /** Display height in px on desktop (scaled down ~20% on phones). */
  height: number;
  source?: string;
}

// Order = scroll order. Founder set the first four on 2026-11-27 (Revlon,
// Arenco, Greaves, Cocoblu); the rest alternate wordmarks and symbol marks.
export const clients: Client[] = [
  { name: "Revlon", logo: "/clients/revlon.svg", height: 22, source: "revlon.com", verified: true },
  { name: "Arenco Group", logo: "/clients/arenco.svg", height: 46, source: "supplied by Mohan's team", verified: true },
  // Added at the founder's request on 2026-11-27. Logo from Wikipedia
  // (File:Greaves_Cotton.svg; greavescotton.com blocks downloads).
  // Founder confirmed on 2026-11-30 that she has Greaves' permission to show it.
  { name: "Greaves Cotton", logo: "/clients/greaves.svg", height: 20, source: "en.wikipedia.org", verified: true },
  { name: "Cocoblu (RattanIndia)", logo: "/clients/cocoblu.svg", height: 26, source: "cocoblu.in", verified: true },
  { name: "Kanoria Chemicals (KCIL)", logo: "/clients/kanoria.png", height: 38, source: "kanoriachem.com", verified: true },
  { name: "Duroflex", logo: "/clients/duroflex.png", height: 24, source: "duroflexworld.com", verified: true },
  // Corrected by the founder on 2026-11-27: the client is GDi Partners, not
  // Global Development Initiative (the earlier logo was the wrong company).
  { name: "GDi Partners", logo: "/clients/gdi-partners.png", height: 36, source: "gdipartners.in", verified: true },
  { name: "Rotimatic", logo: "/clients/rotimatic.svg", height: 25, source: "rotimatic.com", verified: true },
  { name: "Masoom Group", logo: "/clients/masoom.png", height: 46, source: "masoom.in", verified: true },
  { name: "Tarasafe", logo: "/clients/tarasafe.svg", height: 26, source: "tarasafe.com", verified: true },
  { name: "Noble Bioresources", logo: "/clients/noble.svg", height: 37, source: "supplied by Mohan's team", verified: true },
  { name: "Examly", logo: "/clients/examly.svg", height: 30, source: "supplied by Mohan's team", verified: true },
  { name: "VSM Software", logo: "/clients/vsm.svg", height: 36, source: "supplied by Mohan's team", verified: true },
];
