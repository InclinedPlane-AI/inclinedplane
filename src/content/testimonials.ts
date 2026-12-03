/**
 * Testimonials. The first is real (added by the founder, 2026-12-02). The two
 * layout placeholders from 2026-11-22 were removed on 2026-12-03 so nothing
 * invented can reach production. Add a quote only with its exact words, a
 * named person and title (or an approved anonymized attribution), and
 * `verified: true` once the person's written OK is on file.
 * `placeholder: true` + `verified: false` shows a "Placeholder" badge on
 * staging and never renders in production.
 */
import type { Verifiable } from "./verify";

export interface Testimonial extends Verifiable {
  quote: string;
  /** Named person, shown in bold before the role. */
  name?: string;
  role: string;
  company: string;
  placeholder: boolean;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "What stood out was how quickly they understood our business, not just our data. They asked the right questions early and kept the work tied to what our teams actually needed. They also helped us think ahead on how AI could fit into our operations, without the hype.",
    name: "Sachin Vasanth Shenoy",
    role: "Former Head of Product and Technology",
    company: "listed engineering and mobility manufacturer",
    placeholder: false,
    // Flip to true once his written OK to be quoted by name is on file.
    verified: false,
  },
];
