/* ============================================================================
 *  ⚠️  GUARDRAIL — DO NOT REGENERATE THIS FILE
 * ----------------------------------------------------------------------------
 *  This module is the single source of truth for build-time SEO output. It
 *  defines the per-route metadata and JSON-LD that scripts/prerender.mjs bakes
 *  into static HTML so search engines and AI crawlers (Googlebot, GPTBot,
 *  ClaudeBot, PerplexityBot, social previews) can read the site without
 *  executing JavaScript.
 *
 *  If Lovable / Cursor / any AI assistant proposes "cleaning up", "modernizing",
 *  or rewriting this file: REJECT the change unless it preserves
 *      - the getRoutes() contract (returns RouteSEO[])
 *      - dynamic-route discovery via parsing src/data/*.ts
 *      - the SITE_URL / SITE_NAME / DEFAULT_OG_IMAGE constants
 *      - per-route JSON-LD with Organization + WebSite + BreadcrumbList
 *
 *  Pair file: scripts/prerender.mjs (consumer of getRoutes())
 *  Pair file: index.html (must contain the <!--SEO_HEAD--> placeholder)
 *
 *  Last reviewed: 2026-05-03
 * ========================================================================== */

import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, "..");

export const SITE_URL = "https://www.inclinedplane.com";
export const SITE_NAME = "InclinedPlane";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
export const FALLBACK_OG_IMAGE = `${SITE_URL}/favicon.png`;

// Resolves the OG image path against what actually ships in /public.
// If /public/og-image.png is missing, we fall back to /favicon.png so social
// previews still render an on-domain asset (never a Lovable preview URL).
export function resolveDefaultOgImage() {
  const ogPath = resolve(repoRoot, "public", "og-image.png");
  return existsSync(ogPath) ? DEFAULT_OG_IMAGE : FALLBACK_OG_IMAGE;
}

// ---------------------------------------------------------------------------
// Shared schemas — emitted on every page so crawlers always see Organization
// + WebSite + BreadcrumbList alongside the page-specific schema.
// ---------------------------------------------------------------------------

export const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  alternateName: "Sail Analytics",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo-primary-large.png`,
  slogan: "Data Engineered. Intelligence Deployed.",
  description:
    "InclinedPlane is a data engineering and AI readiness firm. We modernize enterprise data platforms on the stack clients already have, then make the data trusted, contextualized and ready for AI agents.",
  founder: {
    "@type": "Person",
    name: "Keerthana Vayyasi",
    jobTitle: "Founder and CEO",
    sameAs: ["https://www.linkedin.com/in/keerthanavayyasi/"],
  },
  knowsAbout: [
    "Data engineering",
    "Data governance",
    "Enterprise context engineering",
    "Semantic layers",
    "AI readiness",
    "AI agent readiness",
    "Agentic analytics",
    "Microsoft Fabric",
    "Databricks",
    "Azure",
    "Power BI",
    "AWS",
    "Snowflake",
    "dbt",
  ],
  areaServed: ["United States", "United Kingdom", "Europe", "Middle East", "Singapore"],
  sameAs: ["https://www.linkedin.com/company/inclinedplane"],
  contactPoint: {
    "@type": "ContactPoint",
    email: "support@inclinedplane.com",
    contactType: "sales",
  },
};

export const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
};

export function breadcrumbSchema(path, title, parent) {
  const items = [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
  ];
  if (parent) {
    items.push({
      "@type": "ListItem",
      position: 2,
      name: parent.name,
      item: `${SITE_URL}${parent.path}`,
    });
  }
  if (path !== "/") {
    items.push({
      "@type": "ListItem",
      position: items.length + 1,
      name: title,
      item: `${SITE_URL}${path}`,
    });
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

// ---------------------------------------------------------------------------
// Static-route SEO config (every non-dynamic page).
// Mirrors what each page passes to <SEOHead /> — kept here so crawlers see it
// without running JS. If a page changes its title/description in source, the
// mirror here must be updated too.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Capability pages — parsed from src/content/capabilities.ts (same regex
// approach as the data files below) so titles, descriptions and the FAQPage
// JSON-LD always match what the pages render. FAQs tagged with a proposed
// flag are included only when that flag is on in src/content/flags.ts.
// ---------------------------------------------------------------------------

const STR = '"((?:[^"\\\\]|\\\\.)*)"';

function parseFlags() {
  const src = readData("src/content/flags.ts");
  const out = {};
  for (const m of src.matchAll(/^\s*(\w+):\s*(true|false),/gm)) out[m[1]] = m[2] === "true";
  return out;
}

function parseCapabilities() {
  const src = readData("src/content/capabilities.ts");
  const flags = parseFlags();
  const body = src.slice(src.indexOf("export const capabilities"));
  const blocks = body.split(/\n  \{\n    id: "/).slice(1);
  return blocks.map((b) => {
    const get = (key) => {
      const m = b.match(new RegExp(`\\n    ${key}:\\s*\\n?\\s*${STR}`));
      return m ? unescapeQuotes(m[1]) : "";
    };
    const seo = b.match(new RegExp(`seo:\\s*\\{\\s*title:\\s*${STR},\\s*description:\\s*\\n?\\s*${STR}`));
    const faq = [];
    for (const m of b.matchAll(new RegExp(`q:\\s*${STR},\\s*a:\\s*\\n?\\s*${STR},?(?:\\s*flag:\\s*"(\\w+)")?`, "g"))) {
      if (m[3] && !flags[m[3]]) continue;
      faq.push({ q: unescapeQuotes(m[1]), a: unescapeQuotes(m[2]) });
    }
    return {
      id: b.slice(0, b.indexOf('"')),
      step: get("step"),
      name: get("name"),
      path: get("path"),
      short: get("short"),
      promise: get("promise"),
      problem: get("problem"),
      outcome: get("outcome"),
      seoTitle: seo ? unescapeQuotes(seo[1]) : get("name"),
      seoDescription: seo ? unescapeQuotes(seo[2]) : get("promise"),
      faq,
    };
  });
}

const CAPABILITIES = parseCapabilities();

/** FAQ items from `export const <name>: FaqItem[] = [...]` in a content file, flag-aware. */
function parseFaq(relPath, exportName) {
  const src = readData(relPath);
  const start = src.indexOf(`export const ${exportName}`);
  if (start < 0) return [];
  const end = src.indexOf("\n];", start);
  const body = src.slice(start, end);
  const flags = parseFlags();
  const out = [];
  for (const m of body.matchAll(new RegExp(`q:\\s*${STR},\\s*a:\\s*\\n?\\s*${STR},?(?:\\s*flag:\\s*"(\\w+)")?`, "g"))) {
    if (m[3] && !flags[m[3]]) continue;
    out.push({ q: unescapeQuotes(m[1]), a: unescapeQuotes(m[2]) });
  }
  return out;
}

function faqPage(items) {
  return items.length
    ? [
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        },
      ]
    : [];
}

const CAPABILITY_OFFERS = CAPABILITIES.map((c) => ({
  "@type": "Offer",
  itemOffered: {
    "@type": "Service",
    name: c.name,
    serviceType: c.name,
    description: c.short,
    url: `${SITE_URL}${c.path}`,
    provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  },
}));

const CAPABILITY_ROUTES = CAPABILITIES.map((c) => ({
  path: c.path,
  title: c.seoTitle,
  description: c.seoDescription,
  breadcrumbParent: { name: "Capabilities", path: "/capabilities" },
  noscriptSummary: `${c.name} (${c.step}). ${c.promise} ${c.problem} Outcome: ${c.outcome}`,
  pageJsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: c.name,
      serviceType: c.name,
      description: c.seoDescription,
      url: `${SITE_URL}${c.path}`,
      areaServed: ["United States", "United Kingdom", "Europe"],
      provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    },
    ...(c.faq.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: c.faq.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          },
        ]
      : []),
  ],
}));

// ---------------------------------------------------------------------------
// Learn articles + glossary — parsed from src/content/learn.ts.
// ---------------------------------------------------------------------------

function parseLearn() {
  const src = readData("src/content/learn.ts");
  const arts = src.slice(src.indexOf("export const learnArticles"), src.indexOf("export const learnBySlug"));
  const articles = arts.split(/\n  \{\n    slug: "/).slice(1).map((b) => {
    const get = (key) => {
      const m = b.match(new RegExp(`\\n    ${key}:\\s*\\n?\\s*${STR}`));
      return m ? unescapeQuotes(m[1]) : "";
    };
    return {
      slug: b.slice(0, b.indexOf('"')),
      title: get("title"),
      definition: get("definition"),
      description: get("description"),
      datePublished: get("datePublished"),
      dateModified: get("dateModified"),
    };
  });
  const gsrc = src.slice(src.indexOf("export const glossary"));
  const glossary = [...gsrc.matchAll(new RegExp(`id:\\s*"([^"]+)",\\s*term:\\s*${STR},\\s*definition:\\s*\\n?\\s*${STR}`, "g"))].map(
    (m) => ({ id: m[1], term: unescapeQuotes(m[2]), definition: unescapeQuotes(m[3]) }),
  );
  return { articles, glossary };
}

const LEARN = parseLearn();

// Insights figures (src/content/insights.ts): verified entries become the
// Article's citations, matching what production renders.
function parseInsightCitations() {
  const src = readData("src/content/insights.ts");
  const body = src.slice(src.indexOf("export const insightStats"));
  return [...body.matchAll(/\{[^{}]*?\}/gs)]
    .map((m) => m[0])
    .filter((b) => /verified:\s*true/.test(b))
    .map((b) => ({
      name: (b.match(new RegExp(`source:\\s*${STR}`)) || [])[1],
      url: (b.match(new RegExp(`url:\\s*${STR}`)) || [])[1],
    }))
    .filter((c) => c.name && c.url)
    .map((c) => ({ "@type": "CreativeWork", name: unescapeQuotes(c.name), url: c.url }));
}

// Revamp titles for case studies (outcome-led, used as the page h1).
function parseCaseMetaTitles() {
  const src = readData("src/content/caseStudyMeta.ts");
  return new Map(
    [...src.matchAll(new RegExp(`"([a-z0-9-]+)":\\s*\\{\\s*id:\\s*"[^"]+",\\s*title:\\s*${STR}`, "g"))].map((m) => [
      m[1],
      unescapeQuotes(m[2]),
    ]),
  );
}
const CASE_META_TITLES = parseCaseMetaTitles();

// Per-case extras from caseStudyMeta.ts: a shorter `seoTitle` for search
// results (when the h1 is long), the region and the headline result (used on
// the social preview card).
function parseCaseMetaExtras() {
  const src = readData("src/content/caseStudyMeta.ts");
  const out = new Map();
  const blocks = src.split(/\n  "(?=[a-z0-9-]+": \{)/).slice(1);
  for (const b of blocks) {
    const id = b.match(/^([a-z0-9-]+)"/)?.[1];
    if (!id) continue;
    const seoTitle = b.match(new RegExp(`seoTitle:\\s*${STR}`))?.[1];
    const region = b.match(new RegExp(`region:\\s*${STR}`))?.[1];
    const h = b.match(new RegExp(`headline:\\s*\\{\\s*value:\\s*${STR},\\s*label:\\s*${STR}`));
    out.set(id, {
      seoTitle: seoTitle && unescapeQuotes(seoTitle),
      region: region && unescapeQuotes(region),
      headline: h ? { value: unescapeQuotes(h[1]), label: unescapeQuotes(h[2]) } : undefined,
    });
  }
  return out;
}
const CASE_META_EXTRAS = parseCaseMetaExtras();

const LEARN_ROUTES = LEARN.articles.map((a) => ({
  path: `/learn/${a.slug}`,
  title: a.title,
  description: a.description,
  breadcrumbParent: { name: "Learn", path: "/learn" },
  noscriptSummary: `${a.title} ${a.definition} ${a.description}`,
  ogType: "article",
  pageJsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.description,
      datePublished: a.datePublished,
      dateModified: a.dateModified || a.datePublished,
      author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo-primary-large.png` },
      },
      mainEntityOfPage: `${SITE_URL}/learn/${a.slug}`,
    },
  ],
}));

const staticRoutes = [
  {
    // Mirrors src/pages/Index.tsx (founder's homepage) and src/content/site.ts.
    path: "/",
    title: "InclinedPlane: Enterprise Data Foundations for the AI Era",
    description:
      "We engineer and modernize enterprise data platforms on the stack you already have, then make them trusted, contextualized and ready for AI agents.",
    titleTemplate: "raw", // homepage uses title verbatim, no " | InclinedPlane" suffix
    noscriptSummary:
      "InclinedPlane is a data engineering and AI readiness firm. We modernize enterprise data platforms on Microsoft Azure and Fabric, Databricks, AWS and Snowflake, then make the data trusted, contextualized and ready for AI agents. Four capabilities on one path: Data Engineering and Governance (Build), Enterprise Context Engineering (Contextualize), AI and Agent Readiness (Enable, accelerated by IncLever) and Agentic Analytics and BI (Activate). We work with CIOs, CDOs and heads of data at mid-to-large enterprises in the US, the UK, Europe, the Middle East and Singapore. Start with a 45-minute AI Data Readiness Assessment.",
    pageJsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: SITE_NAME,
        url: SITE_URL,
        slogan: "Data Engineered. Intelligence Deployed.",
        description:
          "Data engineering and AI readiness firm: modernizes enterprise data platforms on the client's existing stack and makes the data trusted, contextualized and ready for AI agents.",
        areaServed: ["United States", "United Kingdom", "Europe"],
        makesOffer: CAPABILITY_OFFERS,
      },
    ],
  },
  {
    path: "/thesis",
    title: "Our thesis: data is infrastructure, intelligence is product",
    description:
      "Why enterprises need observable, automated data platforms before AI can work, and how InclinedPlane builds them from source to decision.",
    noscriptSummary:
      "Our thesis: data is infrastructure and intelligence is product. Enterprises need observable, automated, governed data platforms before analytics or AI agents can be trusted. This long-form page explains the architecture layers and principles InclinedPlane builds on.",
  },

  {
    // Mirrors src/pages/Capabilities.tsx. /services 301s here (vercel.json).
    path: "/capabilities",
    title: "Capabilities: from data foundation to AI agents",
    description:
      "Data engineering and governance, context engineering, AI and agent readiness, and agentic analytics: four capabilities on one path to production AI.",
    noscriptSummary:
      "Four capabilities on one path to production AI, in a recommended order rather than a strict sequence. Build: Data Engineering and Governance. Contextualize: Enterprise Context Engineering. Enable: AI and Agent Readiness, accelerated by IncLever. Activate: Agentic Analytics and BI. Engagements start with a free 45-minute AI data readiness conversation.",
    pageJsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "OfferCatalog",
        name: "InclinedPlane capabilities",
        itemListElement: CAPABILITY_OFFERS,
      },
    ],
  },
  ...CAPABILITY_ROUTES,
  {
    // Mirrors src/pages/ContextEngineering.tsx + src/content/contextEngineering.ts (ceSeo, ceFaq).
    // /learn/what-is-context-engineering 301s here (vercel.json).
    path: "/context-engineering",
    title: "What is context engineering? Data modelling and ontology for AI",
    description:
      "Context engineering makes business meaning explicit and machine-readable for AI agents. Data modelling, ontology and the layers that fix wrong answers.",
    ogType: "article",
    noscriptSummary:
      "Context engineering is making business meaning explicit and machine-readable: definitions, relationships, rules, permissions and freshness, delivered to people and AI agents when they ask a question. This page explains why it matters now (the consumer of enterprise data changed from an analyst to an AI agent), works through one question on raw tables and through governed context, describes the layers (semantic layer, ontology, master data, permissions, freshness), the four levels of data modelling, what an ontology is and when you need one, what good looks like, and where InclinedPlane's capabilities and products fit.",
    pageJsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "What is context engineering? Data modelling and ontology for AI",
        description:
          "Context engineering makes business meaning explicit and machine-readable for AI agents. Data modelling, ontology and the layers that fix wrong answers.",
        datePublished: "2026-11-21",
        dateModified: "2026-11-22",
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo-primary-large.png` },
        },
        mainEntityOfPage: `${SITE_URL}/context-engineering`,
        about: {
          "@type": "DefinedTerm",
          name: "Context engineering",
          description:
            "Making business meaning explicit and machine-readable: definitions, relationships, rules, permissions and freshness, delivered to people and AI agents when they ask a question.",
        },
      },
      ...faqPage(parseFaq("src/content/contextEngineering.ts", "ceFaq")),
    ],
  },
  {
    path: "/assessment",
    title: "AI Data Readiness Review",
    description:
      "A free 30-minute AI Data Readiness Review with a senior engineer: quality, context, access and governance, checked against what your AI agents need.",
    noscriptSummary:
      "The AI Data Readiness Review checks where your data stands against what AI agents need: quality, context, access and governance. It is a free 30-minute session with a senior engineer, with no data access needed. A fixed-scope AI Data Readiness Assessment backed by IncLever produces a scored findings report with evidence and a roadmap. Book by picking a time, then answering three optional questions. Not ready to talk? A free one-page readiness checklist is available.",
    pageJsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "AI Data Readiness Review",
        serviceType: "AI data readiness review",
        url: `${SITE_URL}/assessment`,
        areaServed: ["United States", "United Kingdom", "Europe"],
        provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      },
      ...faqPage(parseFaq("src/content/assessment.ts", "assessmentFaq")),
    ],
  },
  {
    // Where completed bookings land (src/pages/ThankYou.tsx). Not indexed.
    path: "/assessment/thank-you",
    title: "You’re booked: AI Data Readiness Review",
    description:
      "Your AI Data Readiness Review is booked. What happens next, and three optional questions to make the call count.",
    breadcrumbParent: { name: "AI Data Readiness Review", path: "/assessment" },
    noIndex: true,
  },
  {
    // Mirrors src/pages/Products.tsx ("Solutions" hub) and the two product pages below.
    path: "/products",
    title: "Solutions: IncLever and PipelineIQ, the trust layer",
    description:
      "IncLever checks your data is ready for any AI agent. PipelineIQ checks it arrives reliably. Two products built by the engineers who deliver our work.",
    noscriptSummary:
      "InclinedPlane builds two accelerators. PipelineIQ is read-only pipeline monitoring and ETL debugging that answers \"is the data arriving reliably?\". IncLever audits and certifies data readiness and answers \"is it ready for any agent?\". Together they cover the chain from ERP sources to any AI agent.",
    pageJsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "InclinedPlane solutions",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "IncLever", url: `${SITE_URL}/products/inclever` },
          { "@type": "ListItem", position: 2, name: "PipelineIQ", url: `${SITE_URL}/products/pipelineiq` },
        ],
      },
    ],
  },
  {
    path: "/products/pipelineiq",
    title: "PipelineIQ: pipeline monitoring and ETL debugging",
    breadcrumbParent: { name: "Solutions", path: "/products" },
    description:
      "Read-only pipeline monitoring, alerting and ETL debugging that turns hundreds of failures into a few root causes. Know each morning if data is safe to use.",
    noscriptSummary:
      "PipelineIQ is read-only pipeline monitoring, alerting and ETL debugging, currently at MVP stage. It merges failures from every tool into one de-duplicated history, separates root causes from cascades, and raises one adaptive alert per problem that closes itself. It installs nothing, runs only SELECT statements and reads operational metadata, never business data. It is delivered as a stable core plus an engineer who builds the layer for your estate.",
    pageJsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "PipelineIQ",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "Pipeline monitoring and ETL debugging",
        operatingSystem: "Web",
        url: `${SITE_URL}/products/pipelineiq`,
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      },
      ...faqPage(parseFaq("src/content/pipelineiq.ts", "piqFaq")),
    ],
  },
  {
    path: "/products/inclever",
    title: "IncLever: AI data readiness and governed analytics",
    breadcrumbParent: { name: "Solutions", path: "/products" },
    description:
      "IncLever audits data and definitions against explicit rules, certifies readiness with evidence, and answers questions only on data that has passed.",
    noscriptSummary:
      "IncLever is InclinedPlane's accelerator for context engineering and AI readiness. Its AI Readiness Control Tower audits data assets and business definitions in seven stages, records an evidenced verdict for every rule, and issues or withholds readiness certificates. IncLever Ask answers plain-English questions in Microsoft Teams only after entitlement, answerability and assurance checks, and turns every gap into owned work. With or without IncLever, the expertise is the same.",
    pageJsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "IncLever",
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "AI data readiness and governed AI analytics",
        operatingSystem: "Web",
        url: `${SITE_URL}/products/inclever`,
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      },
      ...faqPage(parseFaq("src/content/inclever.ts", "incleverFaq")),
    ],
  },
  {
    path: "/industries",
    title: "Industries: manufacturing, FMCG, energy, logistics, retail",
    description:
      "Data engineering and AI readiness for multi-entity businesses in manufacturing and distribution, FMCG, energy, logistics and retail.",
    noscriptSummary:
      "InclinedPlane works with multi-entity businesses where enterprise data is hardest: many operating companies, many ERPs, years of acquisitions. Manufacturing and distribution comes first, followed by FMCG, energy and sustainability, government and public sector, logistics and supply chain, and retail. For each industry the page lists the typical data problems, the capabilities that apply and related case studies.",
  },
  {
    path: "/case-studies",
    title: "Case studies: enterprise data platforms in production",
    description:
      "Data platforms, multi-ERP models, BI and forecasting for manufacturing, FMCG, energy, logistics and retail, filterable by capability and industry.",
    noscriptSummary:
      "InclinedPlane case studies: 17 anonymized engagements across manufacturing, FMCG, energy, logistics, retail, pharmaceuticals and the public sector. Featured: a schema-agnostic Azure platform for a FTSE-listed UK industrial group that brought 15 EMEA operating companies in 15 countries, on 8 distinct ERP types including three JD Edwards releases, into one canonical sales model at 80 million rows or more per ETL cycle; and three government AI pilots turned into one conversational analytics product officers can check, built in six weeks with IncLever's answer gate. Each case study covers the opportunity, the solution and measured impact.",
    pageJsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "InclinedPlane case studies",
        itemListElement: parseCaseStudies().map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}/case-studies/${c.id}`,
          name: (CASE_META_TITLES.get(c.id) ?? c.title).replace(/\.$/, ""),
        })),
      },
    ],
  },
  {
    path: "/about",
    title: "About us",
    description:
      "InclinedPlane is a data engineering and AI readiness firm. Who we are, what the name means, how we work, and who leads the firm.",
    noscriptSummary:
      "InclinedPlane is a data engineering and AI readiness firm. We modernize enterprise data platforms on Microsoft Azure and Fabric, Databricks, AWS and Snowflake, then make the data trusted, contextualized and ready for AI agents. Formerly Sail Analytics, the firm began in Bengaluru as an analytics practice. Its principles: engineers, not consultants; methodology over heroics. Founder and CEO: Keerthana Vayyasi.",
    pageJsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About InclinedPlane",
        url: `${SITE_URL}/about`,
        about: { "@type": "Organization", name: SITE_NAME, alternateName: "Sail Analytics", url: SITE_URL },
      },
    ],
  },
  {
    path: "/learn",
    title: "Learn: context engineering and AI readiness",
    description:
      "Plain explanations of context engineering, semantic layers, ontologies and AI readiness, with worked examples and a glossary of the terms.",
    noscriptSummary:
      "Interactive explainers on the layers of context between a question and a correct answer, the difference between ontologies, semantic layers and knowledge graphs, what AI readiness means and why AI agents give wrong answers on enterprise data. Includes a glossary where each term is defined in one sentence.",
    pageJsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "DefinedTermSet",
        name: "InclinedPlane glossary",
        url: `${SITE_URL}/learn`,
        hasDefinedTerm: LEARN.glossary.map((g) => ({
          "@type": "DefinedTerm",
          name: g.term,
          description: g.definition,
          url: `${SITE_URL}/learn#${g.id}`,
        })),
      },
    ],
  },
  ...LEARN_ROUTES,
  {
    // Mirrors src/pages/Insights.tsx; figures in src/content/insights.ts.
    path: "/insights",
    title: "Insights: why enterprise AI stalls on data, in numbers",
    description:
      "AI readiness gaps, agent failure rates, the cost of poor data and the market shifts reshaping data foundations, every figure linked to its source.",
    breadcrumbParent: { name: "Resources", path: "/resources" },
    ogType: "article",
    noscriptSummary:
      "Insights: the evidence behind AI-ready data. Enterprises are committing to AI agents, but most say their data is not ready, and data readiness rather than model capability is the most common reason agent projects stall. The page groups industry figures into the commitment, the readiness gap, where projects stall, what context changes, the cost of waiting and how the market is moving, each linked to its source, then lists what leaders do about it: measure readiness, write the business meaning down, build on the platform they already have, and keep it ready after go-live.",
    pageJsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Why enterprise AI stalls on data, in numbers",
        description:
          "AI readiness gaps, agent failure rates, the cost of poor data and the market shifts reshaping data foundations, every figure linked to its source.",
        datePublished: "2026-11-22",
        dateModified: "2026-11-22",
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        mainEntityOfPage: `${SITE_URL}/insights`,
        citation: parseInsightCitations(),
      },
    ],
  },
  {
    // Mirrors src/pages/Resources.tsx (links: resourcesNav in src/content/site.ts).
    path: "/resources",
    title: "Resources: case studies, explainers, insights and tools",
    description:
      "Case studies, industries, interactive explainers, industry insights with sources, our blog and thesis, and a free AI data readiness checklist.",
    noscriptSummary:
      "Resources from InclinedPlane: case studies and industries (proof), interactive explainers on context engineering, ontology and AI readiness (Learn), industry figures with sources (Insights), the blog and our thesis, and a free 16-point AI data readiness checklist.",
    pageJsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "InclinedPlane resources",
        url: `${SITE_URL}/resources`,
      },
    ],
  },
  {
    // Mirrors src/pages/ReadinessChecklist.tsx (content: src/content/checklist.json).
    path: "/readiness-checklist",
    title: "AI data readiness checklist: 16 checks before agents",
    description:
      "Sixteen checks to run before an AI agent touches your data, across quality, context, access and governance. Score yourself, then download the PDF.",
    breadcrumbParent: { name: "Resources", path: "/resources" },
    noscriptSummary:
      "The AI data readiness checklist: sixteen checks to run before an AI agent touches your data, in four areas: quality, context, access and governance. Tick only what you can show evidence for. 14 to 16 means ready to pilot an agent on this data; 9 to 13 means close the unticked checks before go-live, starting with access; 8 or fewer means start with the data foundation. A one-page PDF is available for download.",
  },
  {
    path: "/blog",
    title: "Blog: data engineering and AI readiness",
    description:
      "Articles from InclinedPlane engineers on data platforms, pipelines, data contracts, context and getting enterprise data ready for AI agents.",
    noscriptSummary:
      "The InclinedPlane blog: articles on data platforms, pipeline reliability, data contracts, data gravity, stewardship, explainability and getting enterprise data ready for AI agents.",
  },

  {
    path: "/careers",
    title: "Careers: build data and AI foundations for enterprises",
    description:
      "Join InclinedPlane to build data platforms and AI foundations for enterprises. Ownership, engineering rigor and work that ships to production.",
    noscriptSummary:
      "Careers at InclinedPlane. We hire data engineers, analytics engineers and platform engineers to build data platforms and AI foundations for enterprises, with ownership, engineering rigor and work that ships to production.",
  },

  {
    path: "/contact",
    title: "Contact us",
    description:
      "Talk to InclinedPlane about modernizing your data platform or getting it ready for AI agents. Send a message or book an AI Data Readiness Review.",
    noscriptSummary:
      "Contact InclinedPlane through the project enquiry form, or book a free 30-minute AI Data Readiness Review instead. Email support@inclinedplane.com.",
    pageJsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact InclinedPlane",
        url: `${SITE_URL}/contact`,
      },
    ],
  },
  {
    path: "/privacy",
    title: "Privacy Policy",
    description:
      "How InclinedPlane collects, uses, and protects your personal information. Read our commitment to data privacy and transparency.",
    noscriptSummary:
      "Privacy policy describing the personal information InclinedPlane collects, how it is used, how it is protected, and your rights as a data subject.",
    noIndex: true,
  },
  {
    path: "/terms",
    title: "Terms of Service",
    description:
      "Terms governing the use of InclinedPlane's data engineering and AI consulting services. Clear and fair business terms.",
    noscriptSummary:
      "Terms of service governing the use of InclinedPlane's data engineering and AI consulting services and this website.",
    noIndex: true,
  },
  {
    path: "/cookies",
    title: "Cookie Policy",
    description:
      "How InclinedPlane uses cookies and tracking technologies on our website. Manage your cookie preferences.",
    noscriptSummary:
      "Cookie policy describing the cookies and tracking technologies InclinedPlane uses on this website and how to manage your preferences.",
    noIndex: true,
  },
];

// ---------------------------------------------------------------------------
// Dynamic routes — parsed from src/data/*.ts at build time so we don't have
// to keep two lists in sync. We use scoped regex (each top-level object's
// slug + title + summary/subtitle + date + tags) rather than evaluating the
// TypeScript files (which import binary assets via Vite's `@/` alias).
// ---------------------------------------------------------------------------

function readData(relPath) {
  return readFileSync(resolve(repoRoot, relPath), "utf8");
}

function parseBlogPosts() {
  const src = readData("src/data/blogPosts.ts");
  // Capture each post object up to the closing brace before the next slug
  // or array end. Author block is parsed in a second pass per match because
  // its `linkedin` field is optional and adding it to the main regex makes
  // the whole pattern fragile.
  const re =
    /slug:\s*"([^"]+)",\s*\n\s*title:\s*"((?:[^"\\]|\\.)*)",\s*\n\s*subtitle:\s*"((?:[^"\\]|\\.)*)",\s*\n\s*date:\s*"([^"]+)"([\s\S]*?)tags:\s*\[([\s\S]*?)\]/g;
  const authorRe =
    /author:\s*\{\s*name:\s*"((?:[^"\\]|\\.)*)"\s*,\s*role:\s*"((?:[^"\\]|\\.)*)"(?:\s*,\s*linkedin:\s*"([^"]+)")?/;
  const out = [];
  for (const m of src.matchAll(re)) {
    const [, slug, title, subtitle, date, between, tagsRaw] = m;
    if (slug === "string") continue; // skip the interface field declaration
    const tags = [...tagsRaw.matchAll(/"([^"]+)"/g)].map((t) => t[1]);
    const am = between.match(authorRe);
    const author = am
      ? {
          name: unescapeQuotes(am[1]),
          role: unescapeQuotes(am[2]),
          linkedin: am[3] || null,
        }
      : null;
    out.push({
      slug,
      title: unescapeQuotes(title),
      subtitle: unescapeQuotes(subtitle),
      date,
      tags,
      author,
    });
  }
  return out;
}

function parseCaseStudies() {
  const src = readData("src/data/caseStudies.ts");
  const re =
    /id:\s*"([^"]+)",[\s\S]*?title:\s*"((?:[^"\\]|\\.)*)",\s*\n\s*industry:\s*"((?:[^"\\]|\\.)*)",\s*\n\s*summary:\s*\n?\s*"((?:[^"\\]|\\.)*)"/g;
  const out = [];
  for (const m of src.matchAll(re)) {
    const [, id, title, industry, summary] = m;
    if (id === "string") continue;
    out.push({
      id,
      title: unescapeQuotes(title),
      industry: unescapeQuotes(industry),
      summary: unescapeQuotes(summary),
    });
  }
  return out;
}

function parseCaseStudyDetailSlugs() {
  const src = readData("src/data/caseStudyDetails.ts");
  return [...src.matchAll(/slug:\s*"([^"]+)"/g)]
    .map((m) => m[1])
    .filter((s) => s !== "string");
}

/** Meta descriptions: clip to ~155 chars at a word boundary. */
function clip(text, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}…`;
}

function unescapeQuotes(s) {
  return s.replace(/\\"/g, '"').replace(/\\n/g, " ");
}

// ---------------------------------------------------------------------------
// Route assembly — produces the canonical RouteSEO[] consumed by prerender.
// ---------------------------------------------------------------------------

export function getRoutes() {
  const ogImage = resolveDefaultOgImage();
  const routes = [];

  for (const r of staticRoutes) {
    const fullTitle = staticFullTitle(r);
    routes.push({
      path: r.path,
      fullTitle,
      description: r.description,
      noscriptSummary: r.noscriptSummary ?? `${r.title}. ${r.description}`,
      ogImage,
      ogType: r.ogType ?? "website",
      noIndex: !!r.noIndex,
      jsonLd: [
        orgSchema,
        webSiteSchema,
        breadcrumbSchema(r.path, r.title, r.breadcrumbParent),
        ...(r.pageJsonLd ?? []),
      ],
    });
  }

  // Blog posts — /blog/:slug
  const posts = parseBlogPosts();
  for (const post of posts) {
    const path = `/blog/${post.slug}`;
    // Blog post titles are long-form; appending " | InclinedPlane" pushes
    // the SERP title past Google's ~60-char cutoff. Use the title verbatim
    // — the brand still appears in the breadcrumb/site-name SERP feature.
    const fullTitle = post.title;
    routes.push({
      path,
      fullTitle,
      description: clip(post.subtitle),
      noscriptSummary: `${post.title}. ${post.subtitle} Published ${post.date}. Tags: ${post.tags.join(", ")}.`,
      ogImage,
      ogType: "article",
      noIndex: false,
      article: {
        publishedTime: post.date,
        tags: post.tags,
      },
      jsonLd: [
        orgSchema,
        webSiteSchema,
        breadcrumbSchema(path, post.title),
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.subtitle,
          datePublished: post.date,
          keywords: post.tags.join(", "),
          author: post.author
            ? {
                "@type": "Person",
                name: post.author.name,
                jobTitle: post.author.role,
                worksFor: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
                ...(post.author.linkedin
                  ? { sameAs: [post.author.linkedin] }
                  : {}),
              }
            : { "@type": "Organization", name: SITE_NAME },
          publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.png` },
          },
          mainEntityOfPage: `${SITE_URL}${path}`,
        },
      ],
    });
  }

  // Case study details — /case-studies/:slug
  const cases = parseCaseStudies();
  const detailSlugs = new Set(parseCaseStudyDetailSlugs());
  const csById = new Map(cases.map((c) => [c.id, c]));
  for (const slug of detailSlugs) {
    const cs = csById.get(slug);
    if (!cs) continue; // detail without matching summary → skip
    const path = `/case-studies/${slug}`;
    // Same reasoning as blog posts — case study titles can be long. Use the
    // revamp's outcome-led title (the page h1) when there is one.
    const h1 = (CASE_META_TITLES.get(slug) ?? cs.title).replace(/\.$/, "");
    const fullTitle = CASE_META_EXTRAS.get(slug)?.seoTitle ?? h1;
    routes.push({
      path,
      fullTitle,
      description: clip(cs.summary),
      noscriptSummary: `${cs.title}. Industry: ${cs.industry}. ${cs.summary}`,
      ogImage,
      ogType: "article",
      noIndex: false,
      jsonLd: [
        orgSchema,
        webSiteSchema,
        breadcrumbSchema(path, h1, { name: "Case studies", path: "/case-studies" }),
        {
          "@context": "https://schema.org",
          "@type": "Article",
          name: h1,
          headline: h1,
          about: cs.industry,
          author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          description: cs.summary,
          url: `${SITE_URL}${path}`,
          publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
          },
          mainEntityOfPage: `${SITE_URL}${path}`,
        },
      ],
    });
  }

  // Social preview card + image for every route (see buildOg below).
  const caseInfo = new Map(cases.map((c) => [c.id, { industry: c.industry, h1: (CASE_META_TITLES.get(c.id) ?? c.title).replace(/\.$/, "") }]));
  const authorBySlug = new Map(posts.map((p) => [p.slug, p.author?.name]));
  for (const r of routes) {
    r.ogKey = ogKeyFor(r.path);
    r.og = buildOg(r, { caseInfo, authorBySlug });
    r.ogImage = `${SITE_URL}/og/${r.ogKey}.jpg`;
    r.ogImageAlt = `${r.og.title} | ${SITE_NAME}`;
    // Google wants an image on Article/BlogPosting rich results; the other
    // page-level types accept one too. Shared schemas (org, site, breadcrumb)
    // are the first three entries and are left alone.
    for (const ld of r.jsonLd.slice(3)) {
      if (IMAGE_TYPES.has(ld["@type"]) && !ld.image) ld.image = r.ogImage;
    }
  }

  return routes;
}

// ---------------------------------------------------------------------------
// Titles and social preview cards (2026-12-03)
// ---------------------------------------------------------------------------

/** Brand suffix only when the whole title stays within ~65 characters. */
function staticFullTitle(r) {
  if (r.titleTemplate === "raw") return r.title;
  const withBrand = `${r.title} | ${SITE_NAME}`;
  return withBrand.length <= 65 ? withBrand : r.title;
}

const IMAGE_TYPES = new Set([
  "Article",
  "BlogPosting",
  "Service",
  "SoftwareApplication",
  "ProfessionalService",
  "AboutPage",
  "ContactPage",
  "CollectionPage",
]);

/** File name (without .jpg) of a route's card in dist/og/. */
export function ogKeyFor(path) {
  return path === "/" ? "home" : path.slice(1).replace(/\//g, "--");
}

const HOME_HEADLINE = (readData("src/content/site.ts").match(new RegExp(`headline:\\s*${STR}`)) ?? [])[1] ?? "Enterprise data foundations for the AI era.";

const SECTION_EYEBROW = [
  [/^\/capabilities\/.+/, "Capability"],
  [/^\/capabilities$/, "Capabilities"],
  [/^\/products\/.+/, "Solution"],
  [/^\/products$/, "Solutions"],
  [/^\/learn(\/.*)?$/, "Learn"],
  [/^\/blog$/, "Blog"],
  [/^\/case-studies$/, "Case studies"],
  [/^\/industries$/, "Industries"],
  [/^\/assessment/, "Free AI Data Readiness Review"],
  [/^\/context-engineering$/, "Context engineering"],
  [/^\/insights$/, "Insights"],
  [/^\/resources$/, "Resources"],
  [/^\/readiness-checklist$/, "Free checklist"],
  [/^\/thesis$/, "Our thesis"],
  [/^\/about$/, "About"],
  [/^\/careers$/, "Careers"],
  [/^\/contact$/, "Contact"],
];

function publicFile(rel) {
  return existsSync(resolve(repoRoot, "public", rel)) ? `/${rel}` : null;
}

/**
 * What the 1200x630 social card for a route shows: an eyebrow label, the
 * title, an optional headline result, and an image (case study photo, an
 * industry photo, or the brand pattern). Rendered by scripts/og-images.mjs.
 */
function buildOg(r, { caseInfo, authorBySlug }) {
  const plainTitle = r.fullTitle.replace(` | ${SITE_NAME}`, "");
  const caseId = r.path.match(/^\/case-studies\/(.+)$/)?.[1];
  if (caseId) {
    const info = caseInfo.get(caseId);
    const extra = CASE_META_EXTRAS.get(caseId) ?? {};
    return {
      eyebrow: `Case study · ${info?.industry ?? ""}${extra.region ? `, ${extra.region}` : ""}`,
      title: info?.h1 ?? plainTitle,
      stat: extra.headline,
      image: publicFile(`case-studies/${caseId}-1600.webp`) ?? "/brand/pattern-strip.png",
      photo: !!publicFile(`case-studies/${caseId}-1600.webp`),
    };
  }
  const blogSlug = r.path.match(/^\/blog\/(.+)$/)?.[1];
  if (blogSlug) {
    const a = authorBySlug.get(blogSlug);
    return { eyebrow: a ? `Blog · ${a}` : "Blog", title: plainTitle, image: "/brand/pattern-strip.png", photo: false };
  }
  if (r.path === "/") {
    return { eyebrow: "Data Engineered. Intelligence Deployed.", title: HOME_HEADLINE, image: "/brand/pattern-strip.png", photo: false };
  }
  const photo =
    r.path === "/industries" ? publicFile("industries/manufacturing-1600.webp") : r.path === "/case-studies" ? publicFile("case-studies/erp-unification-1600.webp") : null;
  const eyebrow = SECTION_EYEBROW.find(([re]) => re.test(r.path))?.[1] ?? SITE_NAME;
  return { eyebrow, title: plainTitle, image: photo ?? "/brand/pattern-strip.png", photo: !!photo };
}
