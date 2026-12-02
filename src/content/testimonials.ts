/**
 * Testimonials. The first is real (added by the founder, 2026-12-02); the other
 * two are PLACEHOLDERS (2026-11-22), hidden everywhere until real quotes arrive
 * (founder, 2026-12-02). Placeholders were written to show the
 * layout, not said by anyone. Replace each with an approved quote (exact
 * words, named person and title or an approved anonymized attribution)
 * before launch. `placeholder: true` + `verified: false` means staging shows
 * them with a "Placeholder" badge and production never renders them.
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
  {
    quote:
      "They found the problems in our data before our agents did. The readiness findings gave security the evidence it needed to approve the rollout.",
    role: "Chief Information Officer",
    company: "FMCG company, India",
    placeholder: true,
    verified: false,
  },
  {
    quote: "Engineers, not slideware. They built on the Azure estate we already had, and our own team runs it today.",
    role: "Director of Analytics",
    company: "Retail and manufacturing group",
    placeholder: true,
    verified: false,
  },
];
