/**
 * Social proof: the client logo wall ("Trusted by") and testimonials.
 * Both are gated by verification markers (src/content/verify.ts):
 * staging shows everything with badges; production shows only verified items
 * and renders nothing at all when none are verified.
 */
import { clients } from "@/content/clients";
import { testimonials } from "@/content/testimonials";
import { SHOW_UNVERIFIED, canShow } from "@/content/verify";
import { Label, SectionIntro, VerifyBadge } from "./primitives";
import { cn } from "@/lib/utils";

/**
 * Client logos as an edge-to-edge infinite scroll. Logos render as uniform
 * white marks on the black band (no rainbow of client colors). The list is
 * rendered twice; the second copy is hidden from assistive tech so screen
 * readers hear each client once. Reduced-motion users get a static row.
 */
function LogoItem({ c, decorative }: { c: (typeof clients)[number]; decorative: boolean }) {
  return (
    <li className="flex h-[60px] shrink-0 items-center justify-center px-6 sm:h-[72px] sm:px-9">
      {c.logo ? (
        <img
          src={c.logo}
          alt={decorative ? "" : c.name}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="block h-[var(--h-sm)] w-auto max-w-[180px] select-none object-contain opacity-80 brightness-0 invert transition-opacity duration-200 hover:opacity-100 sm:h-[var(--h)]"
          style={{ "--h": `${c.height}px`, "--h-sm": `${Math.round(c.height * 0.8)}px` } as React.CSSProperties}
        />
      ) : (
        // Staging only: clients still waiting for a logo file show as a name.
        <span className="flex flex-col items-center gap-1 whitespace-nowrap text-center">
          <span className="text-[15px] font-semibold text-white/85">{c.name}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ip-orange">Logo file needed</span>
        </span>
      )}
    </li>
  );
}

export function ClientMarquee() {
  const shown = clients.filter((c) => canShow(c) && (c.logo || SHOW_UNVERIFIED));
  if (!shown.length) return null;
  // ~3.6s per logo keeps the pace calm regardless of how many clients there are.
  const duration = `${Math.max(24, shown.length * 3.6)}s`;
  return (
    <div className="ip-marquee overflow-hidden" style={{ "--ip-marquee-duration": duration } as React.CSSProperties}>
      <div className="ip-marquee-track flex w-max">
        <ul aria-label="Clients" className="m-0 flex list-none items-center p-0">
          {shown.map((c) => (
            <LogoItem key={c.name} c={c} decorative={false} />
          ))}
        </ul>
        <ul aria-hidden="true" className="ip-marquee-copy m-0 flex list-none items-center p-0">
          {shown.map((c) => (
            <LogoItem key={`copy-${c.name}`} c={c} decorative />
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * The "Trusted by" band: a single slim black strip (a deliberate dark moment),
 * placed right after the homepage proof strip and on /case-studies.
 * The label sits at the page's left edge; the logos scroll to the right edge.
 * Founder asked for "just one strip" on 2026-11-27 (heading and intro removed).
 * Renders nothing in production until at least one logo is verified.
 */
export function TrustedBy() {
  const shown = clients.filter((c) => canShow(c) && (c.logo || SHOW_UNVERIFIED));
  if (!shown.length) return null;
  const anyUnverified = shown.some((c) => !c.verified);
  return (
    <section aria-label="Trusted by" className="bg-black text-white">
      <div className="flex flex-col sm:flex-row sm:items-center">
        <div
          className="flex shrink-0 flex-wrap items-center gap-3 pr-[var(--ip-gutter)] pt-5 sm:border-r sm:border-white/15 sm:py-0 sm:pr-8"
          style={{
            paddingLeft: "max(var(--ip-gutter), calc((100vw - var(--ip-max)) / 2 + var(--ip-gutter)))",
          }}
        >
          <Label dot onDark className="m-0 whitespace-nowrap">
            Trusted by
          </Label>
          {anyUnverified && <VerifyBadge />}
        </div>
        <div className="min-w-0 flex-1">
          <ClientMarquee />
        </div>
      </div>
    </section>
  );
}

/**
 * Testimonials: each quote in the same format, with an orange rule on the left
 * (no cards, no photos, no quote-mark flourishes).
 */
export function Testimonials({ tone = "white" }: { tone?: "white" | "grey" }) {
  // Placeholders stay hidden everywhere until real quotes replace them.
  const shown = testimonials.filter((t) => canShow(t) && !t.placeholder);
  if (!shown.length) return null;

  const Attribution = ({ t }: { t: (typeof shown)[number] }) => (
    <figcaption className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] leading-[1.45]">
      {t.name ? (
        <span>
          <span className="block font-semibold text-black">{t.name}</span>
          <span className="text-ip-muted">{[t.role, t.company].filter(Boolean).join(", ")}</span>
        </span>
      ) : (
        <span>
          <span className="font-semibold text-black">{t.role}</span>
          <span className="text-ip-muted">, {t.company}</span>
        </span>
      )}
      {t.placeholder && SHOW_UNVERIFIED && (
        <span className="inline-flex items-center rounded-full border border-dashed border-[#b42318] bg-[#fef3f2] px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-[#b42318]">
          Placeholder: replace before launch
        </span>
      )}
    </figcaption>
  );

  return (
    <section aria-label="Testimonials" className={cn(tone === "grey" ? "bg-ip-grey" : "bg-white")}>
      <div className="ip-container ip-section">
        <SectionIntro label="In their words" title="What working with us is like." />
        {/* Founder, 2026-12-23: every quote gets the same format (orange line,
            same size), side by side on desktop, stacked on mobile, in list order. */}
        <div className={cn("grid gap-x-12 gap-y-10 border-t-2 border-black pt-10", shown.length > 1 && "lg:grid-cols-2")}>
          {shown.map((t) => (
            <figure key={t.quote} className="m-0 border-l-[3px] border-ip-orange pl-6">
              <blockquote className="m-0 text-[clamp(22px,2.5vw,32px)] font-medium leading-[1.3] tracking-[-0.01em] text-black">
                “{t.quote}”
              </blockquote>
              <Attribution t={t} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
