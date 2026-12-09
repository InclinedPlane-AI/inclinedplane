/**
 * Home — the founder's homepage design, ported into the codebase and refined
 * (brief §7.1). Structure, in the founder's order:
 * hero (+ recent results) → proof strip + client logos → the incline →
 * Contextualize → Enable → mid CTA → Build/Activate → our accelerators
 * (IncLever, PipelineIQ; founder, 2026-12-07) → case studies
 * → testimonials → industries → tools → CEO note → final CTA (order set by the
 * founder, 2026-11-28). The incline's rise-in is the page's one orchestrated motion.
 */
import { Link, useSearchParams } from "react-router-dom";
import { recentResults, site } from "@/content/site";
import { capabilityById } from "@/content/capabilities";
import { industries, industryImage } from "@/content/industries";
import { flags } from "@/content/flags";
import { SHOW_UNVERIFIED } from "@/content/verify";
import { SiteLayout } from "@/components/site/SiteLayout";
import { TrustedBy, Testimonials } from "@/components/site/social";
import { InclineHome, InclineHomeSlash, InclineRows } from "@/components/site/Incline";
import { Label, SectionIntro, Verified, VerifyBadge, buttonClass } from "@/components/site/primitives";
import {
  BookCta,
  CapabilityFeature,
  CaseStudyCard,
  CtaBand,
  FinalCta,
  IncleverCard,
  PipelineiqCard,
  ProofStrip,
  Reassure,
  ToolsTable,
  featuredCaseStudyIds,
} from "@/components/site/sections";
import { FeaturedCaseStudy } from "@/components/site/cases/FeaturedCase";
import { caseEntries } from "@/components/site/cases/caseData";

const Index = () => {
  const build = capabilityById.build;
  const activate = capabilityById.activate;
  // DESIGN TRIAL (2026-11-28): /?caps=slash or /?caps=rows; removed once one is picked.
  const [params] = useSearchParams();
  const capsDesign = params.get("caps");
  // Smaller cards under the featured two: the next three case studies by order
  // (currently lead time, edible oil producer, retail manufacturing chain).
  const moreCaseIds = caseEntries.filter((e) => !e.meta.featured).slice(0, 3).map((e) => e.id);

  return (
    <SiteLayout
      seo={{
        title: "InclinedPlane: Enterprise Data Foundations for the AI Era",
        description:
          "We engineer and modernize enterprise data platforms on the stack you already have, then make them trusted, contextualized and ready for AI agents.",
        path: "/",
      }}
    >
      {/* Hero */}
      <section id="top" className="bg-white">
        <div className="ip-container pt-[clamp(40px,4.4vw,64px)] pb-10">
          <Label dot className="mb-7">
            {site.tagline}
          </Label>
          {/* Max size 72px (ip-h1 is 78px): -8% so the pattern strip peeks above the fold */}
          <h1 className="ip-h1 m-0 max-w-[1000px] text-[clamp(40px,5.8vw,72px)]">{site.headline}</h1>
          <div className="mt-9 flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
            <p className="ip-lead m-0 max-w-[600px]">{site.supportingLine}</p>
            <div className="flex flex-wrap gap-3.5">
              <BookCta source="hero" />
              <Link to="/case-studies" className={buttonClass("secondary")}>
                See case studies
              </Link>
              <Reassure className="basis-full" />
            </div>
          </div>
        </div>
        {/* Recent results: neutral (no orange) so the assessment button stays the main action */}
        <div className="ip-container pb-[clamp(40px,6vw,104px)]">
          <div
            role="region"
            aria-label="Recent results"
            className="grid border-t border-ip-rule-strong md:grid-cols-[minmax(150px,auto)_1fr_1fr]"
          >
            <Label className="py-3 md:self-center md:py-0 md:pr-8">Recent results</Label>
            {recentResults.map((r) => (
              <div
                key={r.caseStudyId}
                className="flex flex-col gap-0.5 border-t border-ip-rule py-3 md:border-l md:border-t-0 md:px-7 md:py-2.5"
              >
                <p className="ip-label-sm m-0">{r.label}</p>
                <p className="m-0 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-black">{r.figure}</span>
                  <Link
                    to={`/case-studies/${r.caseStudyId}`}
                    aria-label={`Case study: ${r.figure}`}
                    className="ip-link text-[14px]"
                  >
                    Case study →
                  </Link>
                </p>
                <p className="m-0 text-[13px] leading-[1.45] text-ip-body">{r.line}</p>
              </div>
            ))}
          </div>
        </div>
        <img
          src="/brand/pattern-strip.png"
          alt=""
          aria-hidden="true"
          width={1737}
          height={1421}
          className="block h-[clamp(180px,20vw,280px)] w-full object-cover object-[60%_50%]"
        />
      </section>

      <ProofStrip />

      <TrustedBy />

      {/* How we build: the incline */}
      <section id="approach" className="bg-ip-grey">
        <div className="ip-container ip-section">
          <SectionIntro label="The incline" title="Four capabilities, one path to production AI.">
            <p className="m-0">
              AI is only as good as the data underneath it. We take enterprises up the incline, from fragmented data to trusted, contextualized foundations that AI agents can act on.
            </p>
            <p className="m-0 font-medium text-black">{site.sequenceLine}</p>
          </SectionIntro>
          {capsDesign === "slash" ? <InclineHomeSlash /> : capsDesign === "rows" ? <InclineRows /> : <InclineHome />}
          <p className="mt-6 mb-0 text-[14px] text-ip-muted">
            <Link to="/capabilities" className="ip-link text-[15px]">
              Explore the four capabilities
            </Link>
          </p>
        </div>
      </section>

      <CapabilityFeature cap={capabilityById.contextualize} ctaLabel="Explore Context Engineering" proofAsLink />

      {/* IncLever and PipelineIQ moved to their own "Our accelerators" section below (founder, 2026-12-07). */}
      <CapabilityFeature cap={capabilityById.enable} tone="grey" ctaLabel="Explore AI Readiness" incleverHref="#accelerators">
        {flags.agentNeutrality && (
          <div className="basis-full border-l-[3px] border-ip-orange pl-5">
            <p className="m-0 text-[18px] font-medium leading-[1.5]">{site.agentNeutralityLine}</p>
          </div>
        )}
      </CapabilityFeature>

      <CtaBand source="mid-home" />

      {/* Supporting capabilities */}
      <section id="capabilities" className="bg-ip-grey">
        <div className="ip-container ip-section">
          <SectionIntro label="Supporting capabilities" title="The foundation underneath, and the payoff on top." titleClass="text-[clamp(30px,3.6vw,44px)] leading-[1.1] font-semibold tracking-[-0.02em]">
            <p className="m-0">
              Engineering and governance sit underneath every engagement. Agentic analytics sits on top, where your teams see the value of everything below it.
            </p>
          </SectionIntro>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="group relative flex flex-col gap-3 rounded-[10px] border border-ip-rule bg-white p-7 transition-colors duration-200 hover:border-black">
              <span className="ip-label">Underneath · Build</span>
              <h3 className="m-0 text-[22px] font-semibold">
                <Link to={build.path} className="no-underline after:absolute after:inset-0 after:content-[''] group-hover:underline underline-offset-4 decoration-1">
                  {build.name}
                </Link>
              </h3>
              <p className="m-0 text-[15px] leading-[1.55] text-ip-body">
                Cloud data platforms, lakehouse architecture, pipelines, ETL and ELT, data integration, legacy modernization, data quality, master data and metadata management, lineage, access controls and governance frameworks.
              </p>
            </div>
            <div className="group relative flex flex-col gap-3 rounded-[10px] border border-black bg-black p-7 text-white">
              <span className="ip-label !text-ip-on-dark">On top · Activate</span>
              <h3 className="m-0 text-[22px] font-semibold">
                <Link to={activate.path} className="no-underline after:absolute after:inset-0 after:content-[''] group-hover:underline underline-offset-4 decoration-1">
                  {activate.name}
                </Link>
              </h3>
              <p className="m-0 text-[16px] font-medium leading-[1.5]">
                {flags.agentNeutrality ? activate.promise : activate.short}
              </p>
              <p className="m-0 text-[15px] leading-[1.55] text-ip-on-dark">
                Conversational analytics agents, agentic BI, natural language querying, automated insights, root-cause analysis, predictive analytics and decision intelligence.
              </p>
            </div>
          </div>
          <Link to="/capabilities" className="ip-link mt-6 inline-flex min-h-[44px] items-center text-base">
            All capabilities
          </Link>
        </div>
      </section>

      {/* Our accelerators: IncLever then PipelineIQ, unchanged cards (founder, 2026-12-07) */}
      <section id="accelerators" className="bg-white border-b border-ip-rule">
        <div className="ip-container ip-section">
          <SectionIntro label="Our accelerators" title="Products that speed up the work, and keep watch after.">
            <p className="m-0">IncLever checks the data is ready for any agent. PipelineIQ checks it arrives.</p>
          </SectionIntro>
          <div className="flex flex-col gap-8">
            <IncleverCard connector={false} />
            <PipelineiqCard connector={false} />
          </div>
        </div>
      </section>

      {/* Case studies: two featured (with diagrams) + a row of smaller cards */}
      <section id="work" className="bg-white">
        <div className="ip-container ip-section">
          <SectionIntro label="Case studies" title="Proven at enterprise scale.">
            <p className="m-0">A multi-ERP platform for a FTSE-listed group, and government AI pilots turned into one product officers can check. Client names withheld.</p>
          </SectionIntro>
          <div className="flex flex-col gap-6">
            {featuredCaseStudyIds().map((id) => (
              <FeaturedCaseStudy key={id} id={id} home />
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {moreCaseIds.map((id) => (
              <CaseStudyCard key={id} id={id} />
            ))}
          </div>
          <Link to="/case-studies" className="ip-link mt-7 inline-flex min-h-[44px] items-center text-base">
            All {caseEntries.length} case studies
          </Link>
        </div>
      </section>

      <Testimonials tone="grey" />

      {/* Industries */}
      <section id="industries" className="bg-white border-t border-ip-rule">
        <div className="ip-container ip-section">
          <SectionIntro label="Industries" title="Built for complex, multi-entity businesses." />
          <div className="grid grid-cols-1 border-t-2 border-black sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <Link
                key={ind.id}
                to={`/industries#${ind.id}`}
                className="group flex flex-col gap-2.5 border-b border-ip-rule-strong py-7 pr-6 no-underline text-black"
              >
                <span className="mb-3 block aspect-[4/3] overflow-hidden rounded-lg">
                  <img
                    {...industryImage(ind)}
                    alt=""
                    sizes="(min-width: 1024px) 240px, (min-width: 640px) 50vw, 100vw"
                    width={800}
                    height={500}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover grayscale contrast-[1.05] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                </span>
                <span className="text-[22px] font-semibold leading-[1.2] group-hover:underline underline-offset-4 decoration-1">{ind.name}</span>
                <span className="text-[16px] leading-[1.55] text-ip-body">{ind.short}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tools and platforms */}
      <section id="tools" className="bg-white border-t border-ip-rule">
        <div className="ip-container ip-section">
          <SectionIntro label="Tools and platforms" title="We work with the stack you already have." titleClass="text-[clamp(30px,3.6vw,44px)] leading-[1.1] font-semibold tracking-[-0.02em]">
            <p className="m-0">Organized the same way we build, from the cloud up to the agents your teams talk to.</p>
          </SectionIntro>
          <ToolsTable />
        </div>
      </section>

      {/* CEO note */}
      <section id="about" className="bg-white border-t border-ip-rule">
        {/* Photo top-aligned with the "A note from our CEO" label (founder, 2026-12-07). */}
        <div className="ip-container ip-section flex flex-wrap items-start gap-12">
          <img
            src={site.founder.photo}
            alt={`${site.founder.name}, ${site.founder.role} of InclinedPlane`}
            width={750}
            height={1000}
            loading="lazy"
            className="aspect-[3/4] object-top w-full max-w-[300px] basis-[300px] shrink rounded-xl object-cover"
          />
          <div className="basis-[420px] grow">
            <Label className="mb-4">A note from our CEO</Label>
            <Verified item={site.founder.quote} badge={false}>
              <blockquote className="m-0 text-[clamp(22px,2.4vw,30px)] font-medium leading-[1.35]">
                {site.founder.quote.text.map((line, i) => (
                  <span key={i} className={i ? "mt-3.5 block" : "block"}>
                    {i === 0 ? "“" : ""}
                    {line}
                    {i === site.founder.quote.text.length - 1 ? "”" : ""}
                  </span>
                ))}
              </blockquote>
              {!site.founder.quote.verified && (
                <p className="mt-3 mb-0 flex flex-wrap items-center gap-2 text-[13px] text-ip-muted">
                  <VerifyBadge /> Draft. Keerthana is rewriting this in her own words.
                </p>
              )}
            </Verified>
            <p className="mt-6 mb-0 text-[16px] text-ip-body">
              <strong className="text-black">{site.founder.name}</strong>, {site.founder.role}
            </p>
            {/* Name and title only here (founder, 2026-12-07); credentials stay on /about. */}
            <a href={site.founder.linkedin} target="_blank" rel="noopener" className="ip-link mt-3 inline-flex min-h-[44px] items-center text-[15px]">
              Connect on LinkedIn
            </a>
            <div className="mt-8 border-t border-ip-rule pt-6">
              <p className="m-0 max-w-[640px] text-[15px] leading-[1.6] text-ip-body">{site.whatWeDo}</p>
            </div>
          </div>
        </div>
      </section>

      <FinalCta source="final-home" />
    </SiteLayout>
  );
};

export default Index;
