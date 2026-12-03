/**
 * /insights: industry figures with sources, grouped into themes, plus the
 * editorial "so what" lines and the moves leaders make.
 *
 * Rules (brief §2.1, §4.4):
 *  - Every figure links to the page where it is stated. Predictions are
 *    labelled as predictions; survey figures name the survey.
 *  - Secondary sources are marked `primary: false` and name the original.
 *  - `verified: false` until a person re-checks the link before launch
 *    (staging shows a badge; production hides the figure).
 *  - Never reuse these on the homepage.
 */
import type { Verifiable } from "./verify";

export type InsightTheme = "adoption" | "readiness" | "failure" | "context" | "cost" | "market-shift";

export interface InsightStat extends Verifiable {
  id: string;
  figure: string;
  claim: string;
  source: string;
  /** YYYY-MM or YYYY-MM-DD */
  date: string;
  url: string;
  primary: boolean;
  /** The original publisher's page, when `url` is a secondary source. */
  primaryUrl?: string;
  theme: InsightTheme;
  note?: string;
  /** Shown large in the hero (one only). */
  hero?: boolean;
}

export const insightThemes: {
  id: InsightTheme;
  label: string;
  title: string;
  intro: string;
  soWhat?: string;
  link?: { label: string; to: string };
}[] = [
  {
    id: "adoption",
    label: "The commitment",
    title: "Agents are on every roadmap.",
    intro: "Enterprises are no longer asking whether to use AI agents, only how fast.",
    soWhat: "The question for a data leader is not whether agents will reach your data, but what they will find when they do.",
  },
  {
    id: "readiness",
    label: "The readiness gap",
    title: "Most enterprise data isn’t ready for them.",
    intro: "Leaders say it themselves: the data foundations underneath AI are the weak point.",
    soWhat: "Readiness is measurable: completeness, freshness, definitions, entitlements and lineage.",
    link: { label: "What AI readiness actually means", to: "/learn/what-ai-readiness-means" },
  },
  {
    id: "failure",
    label: "Where projects stall",
    title: "The gap shows up as abandoned projects.",
    intro: "Pilots that impress in a demo stall in production, and data is the most common reason given.",
    soWhat: "Most failures trace back to missing context, not a weak model.",
    link: { label: "Why AI agents give wrong answers", to: "/learn/why-ai-agents-give-wrong-answers" },
  },
  {
    id: "context",
    label: "What context changes",
    title: "Give agents the meaning, and accuracy follows.",
    intro: "Where vendors and researchers have measured it, explicit business context makes a large, repeatable difference.",
    soWhat: "Definitions, relationships and rules written down once help every agent and every report.",
    link: { label: "Context engineering, explained", to: "/context-engineering" },
  },
  {
    id: "cost",
    label: "The cost of waiting",
    title: "Bad data was already expensive. Agents make it faster.",
    intro: "Poor data quality has a known price. An agent that acts on bad data spreads it further and faster than a report ever did.",
  },
  {
    id: "market-shift",
    label: "The market is moving",
    title: "Platforms, AI labs and ERP vendors are all changing the ground.",
    intro: "Context tooling is being bundled into data platforms, AI labs are moving into services, and ERP deadlines are forcing migrations.",
    soWhat: "Tooling is becoming a commodity. What stays valuable is your business meaning, defined once and kept current, on the stack you already have.",
    link: { label: "Our capabilities", to: "/capabilities" },
  },
];

export const insightMoves: { title: string; body: string; to: string; linkLabel: string }[] = [
  {
    title: "They measure readiness before they pick an agent.",
    body: "A scored, evidence-backed view of quality, context, access and governance on the data a use case needs.",
    to: "/readiness-checklist",
    linkLabel: "The readiness checklist",
  },
  {
    title: "They write the business meaning down.",
    body: "One definition per metric, an ontology for the entities that cause wrong answers, one record per customer.",
    to: "/context-engineering",
    linkLabel: "Context engineering, explained",
  },
  {
    title: "They build on the platform they already have.",
    body: "No migration pitch: the semantic models and governance features they already license, implemented properly.",
    to: "/capabilities",
    linkLabel: "Our four capabilities",
  },
  {
    title: "They keep it ready after go-live.",
    body: "Pipelines watched, readiness checked continuously, drift caught before an agent repeats it.",
    to: "/products",
    linkLabel: "IncLever and PipelineIQ",
  },
];

/**
 * Compiled 2026-11-22. Re-checked 2026-12-03: every `url` page was read again
 * and each claim's wording matched to what the page says (`verified: true`).
 * Where that page is secondary (`primary: false`), `primaryUrl` is the
 * original publisher's page; gartner.com and snowflake.com block automated
 * checks, so those figures are verified against the secondary report only.
 * The Gartner "$12.9M a year" data-quality figure was dropped: no dated
 * source could be confirmed. A new figure starts as `verified: false`.
 */
export const insightStats: InsightStat[] = [
  {
    id: "cloudera-7pct",
    theme: "readiness",
    hero: true,
    figure: "7%",
    claim: "of enterprises say their data is completely ready for AI. More than a quarter (27%) say it is not very or not at all ready.",
    source: "Cloudera and Harvard Business Review Analytic Services, Taming the Complexity of AI Data Readiness",
    date: "2026-03",
    url: "https://cloudera.com/about/news-and-blogs/press-releases/2026-03-05-only-7-percent-of-enterprises-say-their-data-is-completely-ready-for-ai-according-to-new-report-from-cloudera-and-harvard-business-review-analytic-services-reveals.html",
    primary: true,
    note: "Survey of 230+ people involved in AI data decisions, sponsored by Cloudera.",
    verified: true,
  },
  {
    id: "gartner-40pct-apps",
    theme: "adoption",
    figure: "40%",
    claim: "of enterprise applications will include task-specific AI agents by 2026, up from less than 5% in 2025, Gartner predicts.",
    source: "Gartner, reported by UC Today",
    date: "2025-09",
    url: "https://www.uctoday.com/unified-communications/gartner-predicts-40-of-enterprise-apps-will-feature-ai-agents-by-2026/",
    primary: false,
    note: "Prediction (Gartner press release, August 2025).",
    verified: true,
  },
  {
    id: "mckinsey-scaling-agents",
    theme: "adoption",
    figure: "40%",
    claim: "of respondents at organizations with more than $1 billion in revenue say they are scaling AI agents, up from 27% a year earlier.",
    source: "McKinsey, The state of AI in 2026, reported by The Register",
    date: "2026-08",
    url: "https://www.theregister.com/ai-and-ml/2026/08/25/mckinsey-says-enterprise-ai-is-finally-on-the-road-to-roi/5292388",
    primary: false,
    note: "Survey of 1,719 respondents; figure is for $1B+ revenue organizations only.",
    verified: true,
  },
  {
    id: "ibm-cdo-agents",
    theme: "adoption",
    figure: "79%",
    claim: "of senior data and analytics leaders say they are early in defining how to scale and govern AI agents, while 80% have started building datasets to train them.",
    source: "IBM Institute for Business Value, 2025 CDO Study",
    date: "2025-11",
    url: "https://newsroom.ibm.com/2025-11-13-ibm-study-chief-data-officers-redefine-strategies-as-ai-ambitions-outpace-readiness",
    primary: true,
    note: "1,700 senior data and analytics leaders in 27 countries.",
    verified: true,
  },
  {
    id: "cloudera-silos",
    theme: "readiness",
    figure: "56%",
    claim: "name siloed data, or difficulty integrating data sources, as the top obstacle to preparing data for AI, ahead of no clear data strategy (44%) and data quality or bias issues (41%).",
    source: "Cloudera and Harvard Business Review Analytic Services, Taming the Complexity of AI Data Readiness",
    date: "2026-03",
    url: "https://cloudera.com/about/news-and-blogs/press-releases/2026-03-05-only-7-percent-of-enterprises-say-their-data-is-completely-ready-for-ai-according-to-new-report-from-cloudera-and-harvard-business-review-analytic-services-reveals.html",
    primary: true,
    note: "Same survey, 230+ respondents.",
    verified: true,
  },
  {
    id: "ibm-cdo-confidence",
    theme: "readiness",
    figure: "26%",
    claim: "of chief data officers are confident their data can support new AI-enabled revenue streams.",
    source: "IBM Institute for Business Value, 2025 CDO Study",
    date: "2025-11",
    url: "https://newsroom.ibm.com/2025-11-13-ibm-study-chief-data-officers-redefine-strategies-as-ai-ambitions-outpace-readiness",
    primary: true,
    note: "1,700 senior data and analytics leaders.",
    verified: true,
  },
  {
    id: "precisely-43pct",
    theme: "readiness",
    figure: "43%",
    claim: "of data and analytics leaders call data readiness the biggest barrier to aligning AI with business goals, even though 88% say they have the readiness AI needs.",
    source: "Precisely and Drexel LeBow, 2026 State of Data Integrity and AI Readiness",
    date: "2026-01",
    url: "https://www.precisely.com/press-release/fourth-annual-study-finds-ai-confidence-outpaces-readiness-as-data-integrity-gaps-persist/",
    primary: true,
    note: "Survey of 500+ leaders in the US and EMEA; Precisely is a data integrity vendor.",
    verified: true,
  },
  {
    id: "hbr-15pct-agents",
    theme: "readiness",
    figure: "15%",
    claim: "of business and technology leaders say their data and systems are fully ready for agentic AI in core processes. Only 6% fully trust agents to run core processes on their own.",
    source: "Harvard Business Review Analytic Services, reported by Fortune",
    date: "2025-12",
    url: "https://fortune.com/2025/12/09/harvard-business-review-survey-only-6-percent-companies-trust-ai-agents/",
    primary: false,
    note: "Survey of 603 leaders, sponsored by Workato and AWS.",
    verified: true,
  },
  {
    id: "gartner-two-thirds",
    theme: "readiness",
    figure: "Two-thirds",
    claim: "of organizations either lack the right data management practices for AI or aren’t sure whether they have them, in a Gartner study of more than 1,200 organizations.",
    source: "Gartner, reported by CIO.com",
    date: "2025-03",
    url: "https://www.cio.com/article/3851377/3-steps-to-get-your-data-ai-ready.html",
    primary: false,
    primaryUrl: "https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk",
    note: "Study of 1,200+ organizations. Gartner’s own release blocks automated checks; CIO.com states “two thirds”.",
    verified: true,
  },
  {
    id: "gartner-60pct-abandon",
    theme: "failure",
    figure: "60%",
    claim: "of AI projects that run without AI-ready data will be abandoned through 2026, Gartner predicts.",
    source: "Gartner, reported by CIO.com",
    date: "2025-03",
    url: "https://www.cio.com/article/3851377/3-steps-to-get-your-data-ai-ready.html",
    primary: false,
    primaryUrl: "https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk",
    note: "Prediction.",
    verified: true,
  },
  {
    id: "gartner-40pct-agentic",
    theme: "failure",
    figure: "Over 40%",
    claim: "of agentic AI projects will be cancelled by the end of 2027 because of escalating costs, unclear business value or inadequate risk controls, Gartner predicts.",
    source: "Gartner, reported by SD Times",
    date: "2025-06",
    url: "https://sdtimes.com/agentic-ai/gartner-more-than-40-of-agentic-ai-projects-will-be-canceled-in-next-few-years/",
    primary: false,
    primaryUrl: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
    note: "Prediction.",
    verified: true,
  },
  {
    id: "gartner-22pct-scaled",
    theme: "failure",
    figure: "22%",
    claim: "of organizations have successfully scaled AI across multiple business units or adopted an AI-first approach.",
    source: "Gartner survey, reported by TechInformed",
    date: "2026-09",
    url: "https://techinformed.com/gartner-finds-only-22-have-successfully-scaled-ai/",
    primary: false,
    note: "Survey of 1,303 respondents at organizations with $50M+ revenue.",
    verified: true,
  },
  {
    id: "mckinsey-ebit",
    theme: "failure",
    figure: "37%",
    claim: "of respondents attribute at least some EBIT impact to AI, about the same as a year earlier. Just 6% qualify as AI high performers.",
    source: "McKinsey, The state of AI in 2026, reported by The Register",
    date: "2026-08",
    url: "https://www.theregister.com/ai-and-ml/2026/08/25/mckinsey-says-enterprise-ai-is-finally-on-the-road-to-roi/5292388",
    primary: false,
    note: "Survey of 1,719 respondents. High performer: at least 5% of EBIT attributed to AI.",
    verified: true,
  },
  {
    id: "dataiku-59pct",
    theme: "failure",
    figure: "59%",
    claim: "of data leaders say AI hallucinations or inaccuracies have already caused business issues in the past year.",
    source: "Dataiku and The Harris Poll, Global AI Confessions Report: Data Leaders Edition",
    date: "2025-10",
    url: "https://www.dataiku.com/company/news/global-ai-confessions-report-data-leaders-edition",
    primary: true,
    note: "812 senior data executives; vendor-sponsored.",
    verified: true,
  },
  {
    id: "cognizant-50",
    theme: "context",
    figure: "50+",
    claim: "agentic AI engagements led Cognizant to conclude that context readiness, not model capability, is what keeps enterprise agents out of production.",
    source: "Cognizant, Enterprise agentic AI: Building the engineered context layer",
    date: "2026-07",
    url: "https://www.cognizant.com/us/en/insights/insights-blog/how-to-build-engineered-context-layer-for-enterprise-agentic-ai",
    primary: true,
    note: "Practitioner experience, not a survey.",
    verified: true,
  },
  {
    id: "gartner-semantics-80",
    theme: "context",
    figure: "Up to 80%",
    claim: "better agentic AI accuracy, and up to 60% lower cost, by 2027 for companies that prioritize semantics in their AI-ready data, Gartner predicts.",
    source: "Gartner, reported by Fortune",
    date: "2026-05",
    url: "https://fortune.com/2026/05/19/cfo-reduce-agentic-ai-cost-60-percent-fixing-data-problem/",
    primary: false,
    primaryUrl: "https://www.gartner.com/en/newsroom/press-releases/2026-05-11-gartner-says-lack-of-semantics-causes-inaccurate-artificial-intelligence-agents-and-wasted-spending",
    note: "Prediction; “up to” matters.",
    verified: true,
  },
  {
    id: "dbt-benchmark",
    theme: "context",
    figure: "98.2–100%",
    claim: "accuracy when an AI model queried through a semantic layer, against 84.1–90% writing SQL directly on the same tables, in dbt Labs’ 2026 benchmark.",
    source: "dbt Labs, Semantic Layer vs. Text-to-SQL: 2026 benchmark",
    date: "2026-04",
    url: "https://docs.getdbt.com/blog/semantic-layer-vs-text-to-sql-2026",
    primary: true,
    note: "Vendor test of its own product: 11 questions, each run 20 times, on one dataset. Exact figures 98.2% and 100% vs 90.0% and 84.1%.",
    verified: true,
  },
  {
    id: "snowflake-ontology",
    theme: "context",
    figure: "+20%",
    claim: "answer accuracy and 39% fewer tool calls when Snowflake added a plain-text data ontology to its agent stack, against a best-practices baseline.",
    source: "Snowflake research, reported by Atlan",
    date: "2026-05",
    url: "https://atlan.com/know/why-ai-agents-need-an-enterprise-context-layer/",
    primary: false,
    primaryUrl: "https://www.snowflake.com/en/blog/agent-context-layer-trustworthy-data-agents/",
    note: "Snowflake’s internal experiment, reported second-hand by Atlan (Snowflake’s blog blocks automated checks); not stated whether +20% is relative or in percentage points.",
    verified: true,
  },
  {
    id: "gartner-mcp-60",
    theme: "context",
    figure: "60%",
    claim: "of agentic analytics projects that rely solely on MCP will fail by 2028 for lack of a consistent semantic layer, a Gartner analyst warned at the 2026 Data & Analytics Summit.",
    source: "Gartner Data & Analytics Summit 2026 session, reported by Atlan",
    date: "2026-03",
    url: "https://atlan.com/know/gartner/key-takeaways-from-gartner-da-summit-2026/",
    primary: false,
    note: "Analyst prediction from a summit session; no Gartner-published text found.",
    verified: true,
  },
  {
    id: "cognizant-6-18",
    theme: "cost",
    figure: "6–18 months",
    claim: "is the typical investment in an engineered context layer before agents can act with more autonomy, by Cognizant’s estimate. Teams that treat it as platform reuse tend to underestimate the effort by roughly an order of magnitude.",
    source: "Cognizant, Why enterprise agentic AI stalls at the context layer",
    date: "2026-06",
    url: "https://www.cognizant.com/us/en/insights/insights-blog/enterprise-agentic-ai-context-layer-challenges",
    primary: true,
    note: "Practitioner estimate.",
    verified: true,
  },
  {
    id: "gartner-4x",
    theme: "cost",
    figure: "Up to 4×",
    claim: "more is spent on data foundations (data quality, governance, AI-ready people, change management), as a share of revenue, by organizations with successful AI initiatives than by those with poor outcomes.",
    source: "Gartner, reported by CXOToday",
    date: "2026-04",
    url: "https://cxotoday.com/ai/successful-ai-relies-on-data-foundations-gartner-reports-4x-higher-spend-among-leaders/",
    primary: false,
    primaryUrl: "https://www.gartner.com/en/newsroom/press-releases/2026-04-16-gartner-says-organizations-with-successful-ai-initiatives-invest-up-to-four-times-more-in-data-and-analytics-foundations",
    note: "Survey of 353 data and AI leaders. A correlation, not proof of cause.",
    verified: true,
  },
  {
    id: "sap-2027",
    theme: "market-shift",
    figure: "End of 2027",
    claim: "is when SAP’s mainstream maintenance for SAP Business Suite 7 core applications, including SAP ERP 6.0 (ECC), ends, with optional extended maintenance to the end of 2030. Migrations reopen every data model built on it.",
    source: "SAP Support Strategy",
    date: "2026-11",
    url: "https://support.sap.com/onesupport",
    primary: true,
    note: "Applies to SAP Business Suite 7 core applications, EHP 6 to 8.",
    verified: true,
  },
  {
    id: "fabric-iq",
    theme: "market-shift",
    figure: "Fabric IQ",
    claim: "puts an ontology and semantic models over OneLake so people and AI agents share one business vocabulary. Microsoft: “without semantic understanding, AI remains unfit for high-stakes decisions.”",
    source: "Microsoft Learn, What is Fabric IQ?",
    date: "2026-07",
    url: "https://learn.microsoft.com/en-us/fabric/iq/overview",
    primary: true,
    note: "Announced November 2025; the ontology feature is still in preview.",
    verified: true,
  },
  {
    id: "genie-ontology",
    theme: "market-shift",
    figure: "Genie Ontology",
    claim: "became generally available in November 2026; Databricks says the same context is available to agents outside Databricks, such as ChatGPT, Claude and Microsoft Copilot.",
    source: "Databricks, Announcing GA of Genie Ontology",
    date: "2026-11",
    url: "https://databricks.com/blog/announcing-ga-genie-ontology",
    primary: true,
    verified: true,
  },
  {
    id: "snowflake-business-ontology",
    theme: "market-shift",
    figure: "Business Ontology",
    claim: "was announced in Snowflake’s Horizon Catalog in November 2026, with public preview expected soon, letting companies define and approve business terms, assign owners and link them to data.",
    source: "InfoWorld, Snowflake launches Business Ontology to boost AI agent reliability",
    date: "2026-11",
    url: "https://www.infoworld.com/article/4243932/snowflake-launches-business-ontology-to-boost-ai-agent-reliability.html",
    primary: false,
    verified: true,
  },
  {
    id: "fivetran-dbt",
    theme: "market-shift",
    figure: "100,000+",
    claim: "data teams are served by the merged Fivetran and dbt Labs, which positions itself as “the data infrastructure layer that makes agents trustworthy”.",
    source: "Fivetran, Fivetran + dbt Labs complete merger",
    date: "2026-06",
    url: "https://www.fivetran.com/press/fivetran-dbt-labs-complete-merger-to-create-the-data-infrastructure-for-trusted-ai-agents",
    primary: true,
    verified: true,
  },
  {
    id: "anthropic-services",
    theme: "market-shift",
    figure: "May 2026",
    claim: "Anthropic, with Blackstone, Hellman & Friedman and Goldman Sachs, announced a new AI services company for mid-sized companies across sectors.",
    source: "Anthropic, enterprise AI services company announcement",
    date: "2026-05",
    url: "https://www.anthropic.com/news/enterprise-ai-services-company",
    primary: true,
    verified: true,
  },
  {
    id: "openai-deployment",
    theme: "market-shift",
    figure: "$4B",
    claim: "was being raised by OpenAI for a new services venture, The Deployment Company, reported the same day.",
    source: "TechCrunch, citing Bloomberg",
    date: "2026-05",
    url: "https://techcrunch.com/2026/05/04/anthropic-and-openai-are-both-launching-joint-ventures-for-enterprise-AI-services/",
    primary: false,
    note: "Reported figures; other outlets gave different amounts.",
    verified: true,
  },
];
