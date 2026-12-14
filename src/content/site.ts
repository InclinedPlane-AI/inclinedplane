/**
 * Site-wide copy and configuration. Founder-confirmed lines (brief §3.1) are
 * marked; change them only with founder sign-off.
 */

export const site = {
  name: "InclinedPlane",
  formerName: "Sail Analytics",
  url: "https://www.inclinedplane.com",
  email: "support@inclinedplane.com",
  linkedin: "https://www.linkedin.com/company/inclinedplane",

  /**
   * Footer "Ask AI about us" links (ChatGPT, Claude, Perplexity, Google AI
   * Mode). The prompt names the domain so each assistant reads the live site
   * (and /llms.txt) rather than guessing. Keep it under ~300 characters.
   */
  aiSummary: {
    label: "Ask AI about us",
    prompt:
      "Summarise what InclinedPlane (inclinedplane.com) does for enterprises: its data engineering, context engineering and AI readiness services, its IncLever and PipelineIQ products, who it is best suited for, and how its free AI Data Readiness Review works.",
  },

  // Founder-confirmed (brief §3.1)
  tagline: "Data Engineered. Intelligence Deployed.",
  // Changed by the founder, 2026-12-07 (was "Modernizing Enterprise Data Foundations for the AI Era."); "&" per founder.
  headline: "Modernizing Data & Context Foundations for the AI Era.",
  supportingLine:
    "We engineer and modernize enterprise data platforms on the stack you already have, then make them trusted, contextualized and ready for AI agents.",
  sequenceLine:
    "Most organizations are working on several of these at once. We meet you where you are and chart out the path that gets you to trusted AI fastest.",
  incleverLine:
    "Our team does this work on your existing stack and tools. Where it helps, IncLever, our own data readiness product, speeds it up.",
  incleverLine2:
    "With or without IncLever, the expertise is the same. It simply gets you there faster and keeps watch afterward.",

  // Proposed (brief §3.3, flag: agentNeutrality)
  agentNeutralityLine: "Copilot, Genie, Claude or ChatGPT: we make the agent you choose work on your data.",

  /** Plain "what we do" statement for people and AI assistants (brief §11.5). */
  whatWeDo:
    "InclinedPlane is a data engineering and AI readiness firm. We modernize enterprise data platforms on Microsoft Azure and Fabric, Databricks, AWS and Snowflake, then make the data trusted, contextualized and ready for AI agents. We work with CIOs, CDOs and heads of data at mid-to-large enterprises in the US, the UK, Europe, the Middle East and Singapore, from a delivery base in Bengaluru, India.",

  cta: {
    primary: "Book an AI readiness review",
    header: "Book an AI readiness review",
    /** Shorter header button for narrower screens and phones. */
    headerShort: "Book a review",
    midTitle: "Not sure where your data stands?",
    midBody:
      "Book a free 30-minute AI Data Readiness Review. Not ready to talk yet? Get our one-page checklist instead.",
    midButton: "Book an AI readiness review",
    /** Founder's reassurance line under the main CTAs. The lead part shows in the darker text colour. */
    reassureLead: "Free AI Data Readiness Review",
    reassure: "30 minutes · no data access needed",
    checklistButton: "Get the readiness checklist",
    finalTitle: "Start with a 30-minute AI Data Readiness Review.",
    finalBody:
      "We look at your data estate through the lens of what AI agents need: quality, context, access and governance. You leave with a clear view of the gaps, the risks and the fastest path to production AI.",
    finalButton: "Book an AI readiness review",
  },

  office: {
    line: "Offices in the United States and India.",
    verified: true, // confirmed by Mohan's team, 2026-11-22
  },

  founder: {
    name: "Keerthana Vayyasi",
    role: "Founder and CEO",
    linkedin: "https://www.linkedin.com/in/keerthanavayyasi/",
    /** Portrait supplied by the founder, 2026-12-08: 3:4 crop showing face and hands (750x1000); shown 3:4 on the homepage and /about. */
    photo: "/media/keerthana-headshot.jpg",
    /**
     * Not shown anywhere: the founder called this line misleading on 2026-12-07
     * and it was removed from the homepage and /about. Don't re-add it
     * without her new wording.
     */
    credentials: {
      text: "Leads platform modernizations for Fortune 500 companies. Databricks and Microsoft Fabric certified.",
      verified: false,
    },
    /**
     * The founder's own words, restored by her on 2026-12-07 (replacing the
     * 2026-12-03 rewrite "Everyone wants AI agents…"). She chose to keep
     * "unlock", "empower" and "harness the full potential" despite the
     * banned-words list. Change only with her sign-off.
     */
    quote: {
      text: [
        "We’re excited about the possibilities the agentic enterprise will unlock.",
        "We’re committed to building the right data foundations that empower our clients to harness the full potential of this new era.",
      ],
      verified: true,
    },
  },
} as const;

/**
 * Booking (founder's flow, 22 Nov 2026): pick a time first (Calendly embed,
 * which collects name + work email), then three OPTIONAL questions sent to
 * Formspree with the booking's IDs, then a confirmation. Fallback for people
 * who can't find a slot: the same questions + name/email, no calendar.
 *
 * Calendly event: the founder's free 30-minute "AI Data Readiness Review"
 * (connected 2026-11-22; the URL slug still says "assessment", keep it). Calendly's free plan is enough: the embed tells the
 * page when a booking is made (no webhooks needed). Each booking carries UTM
 * tags (utm_source=website, utm_medium=cta, utm_content=<button>) so the
 * Calendly booking shows which call to action it came from.
 */
export const booking = {
  formEndpoint: "https://formspree.io/f/xwvnakbz", // same Formspree form as /contact
  calendlyUrl: "https://calendly.com/keerthana-inclinedplane/ai-data-readiness-assessment",
  calendarConfigured: true,
  durationMinutes: 30,
  questions: {
    role: ["CIO or CTO", "CDO or Head of Data", "CISO or security leader", "Data or analytics leader", "Other"],
    platform: ["Azure or Microsoft Fabric", "Databricks", "Snowflake", "AWS", "Google Cloud", "Mixed or on-premises"],
    blocker: [
      "Data quality",
      "Inconsistent metric definitions",
      "Access and security",
      "Legacy platforms",
      "Not sure yet",
    ],
  },
} as const;

export interface NavItem {
  label: string;
  to: string;
}

export interface NavLinkItem extends NavItem {
  /** One line shown in dropdowns and on hub pages. */
  description: string;
}

export type MenuId = "capabilities" | "solutions" | "resources";

export interface MainNavItem extends NavItem {
  /** Opens a dropdown on hover/focus; the label itself still links to `to`. */
  menu?: MenuId;
}

/**
 * Primary navigation (restructured 2026-11-22 by Mohan's team, replacing the
 * founder's draft in brief §5.2: "Context Engineering", "AI Readiness" and
 * "Capabilities" all led to the same four pillar pages). Dropdown contents:
 * capabilities from src/content/capabilities.ts, solutions from
 * src/data/products.ts, resources from `resourcesNav` below.
 */
export const mainNav: MainNavItem[] = [
  { label: "Context Engineering", to: "/context-engineering" },
  { label: "Capabilities", to: "/capabilities", menu: "capabilities" },
  // Renamed from "Solutions" by the founder, 2026-12-07 (same items and page).
  { label: "Accelerators", to: "/products", menu: "solutions" },
  { label: "Resources", to: "/resources", menu: "resources" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

/** Everything under "Resources": the dropdown, the /resources hub and the footer. */
export const resourcesNav: NavLinkItem[] = [
  { label: "Case studies", to: "/case-studies", description: "Delivered projects, anonymized, with measured results." },
  { label: "Industries", to: "/industries", description: "Where enterprise data is hardest, and what we do there." },
  { label: "Learn", to: "/learn", description: "Interactive explainers on context, ontology and AI readiness." },
  { label: "Insights", to: "/insights", description: "The numbers and shifts behind AI-ready data, with sources." },
  { label: "Blog", to: "/blog", description: "Articles from our engineers on platforms, pipelines and context." },
  { label: "Our thesis", to: "/thesis", description: "Why data is infrastructure and intelligence is product." },
  { label: "Readiness checklist", to: "/readiness-checklist", description: "Sixteen checks to run before an agent touches your data." },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Capabilities",
    links: [
      { label: "Context engineering, explained", to: "/context-engineering" },
      { label: "Data Engineering and Governance", to: "/capabilities/data-engineering-governance" },
      { label: "Enterprise Context Engineering", to: "/capabilities/context-engineering" },
      { label: "AI and Agent Readiness", to: "/capabilities/ai-agent-readiness" },
      { label: "Agentic Analytics and BI", to: "/capabilities/agentic-analytics" },
    ],
  },
  {
    title: "Accelerators", // renamed from "Solutions" to match the header (founder, 2026-12-07)
    links: [
      { label: "All accelerators", to: "/products" },
      { label: "IncLever", to: "/products/inclever" },
      { label: "PipelineIQ", to: "/products/pipelineiq" },
      { label: "AI Data Readiness Review", to: "/assessment" },
    ],
  },
  {
    title: "Resources",
    links: resourcesNav.map(({ label, to }) => ({ label, to })),
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
  { label: "Cookies", to: "/cookies" },
];

/**
 * "Recent results" bar under the homepage hero (founder request, 2026-11-28).
 * Figures come from the two featured case studies; keep them in step with
 * caseStudyMeta / caseStudyDetails if those change.
 */
export const recentResults: { label: string; figure: string; line: string; caseStudyId: string }[] = [
  {
    label: "FTSE-listed industrial group, EMEA",
    figure: "8 ERPs, 15 countries, 1 model",
    line: "15 operating companies on 8 different ERP types in one sales model, refreshed four times a day.",
    caseStudyId: "erp-unification",
  },
  {
    label: "Government AI, India",
    figure: "3 pilots → 1 product",
    line: "Answers officers can check, on data that stays on government servers.",
    caseStudyId: "gov-ai-pilots-to-product",
  },
];
