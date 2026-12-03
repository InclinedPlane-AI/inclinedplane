/**
 * Extra story content for the richest case studies: the featured panels on
 * home and /case-studies, and the "at a glance", data-flow and challenges
 * blocks on the detail page. Optional: a case study without an entry here
 * renders the standard template.
 *
 * Client names are withheld (brief §0.7). Figures come from the delivery
 * teams' case study documents (November 2026) and are dated where the source
 * dates them.
 */
export interface CaseStory {
  /** One line on who the client is, anonymized. */
  context: string;
  glance: [label: string, value: string][];
  /** Three or four numbers for the featured panel. */
  highlights: { value: string; label: string }[];
  flowTitle: string;
  /** The chain from source to outcome, drawn as connected stages. */
  flow: { title: string; detail: string; accent?: boolean }[];
  challenges?: [challenge: string, solved: string][];
  /** Another case study for the same client. */
  sameClient?: { id: string; label: string };
}

export const caseStories: Record<string, CaseStory> = {
  "erp-unification": {
    context: "FTSE-listed UK industrial group · revenue in the billions · 80 to 90 countries",
    glance: [
      ["Client", "FTSE-listed UK industrial group, revenue in the billions"],
      ["Scope", "EMEA division: 15 operating companies in 15 countries on the platform today; sales and opportunity data first, Asia, the Americas and new domains planned for 2027"],
      ["Sources", "8 distinct ERP types, including JD Edwards (8.11, 9.0 and 9.2), Dynamics, Infor LN and regional systems, in the cloud and on-premises"],
      ["Platform", "Microsoft Azure end to end: Data Factory, Databricks, Synapse, Power BI, DevOps"],
      ["Program", "About 12 months, pilot to full EMEA rollout; 4 refreshes a day in production, 1 a day in dev, test and pre-prod"],
    ],
    highlights: [
      { value: "8", label: "Distinct ERP types in one model" },
      { value: "15", label: "Operating companies, 15 countries" },
      { value: "80M+", label: "Rows per ETL cycle" },
      { value: "2–3 wks", label: "To onboard a known ERP" },
    ],
    flowTitle: "Any ERP, any release, one model",
    flow: [
      { title: "8 ERP types, 15 countries", detail: "JD Edwards 8.11, 9.0, 9.2, Dynamics, Infor LN, regional systems" },
      { title: "Bronze", detail: "Data Factory landing: watermark, CDC or full load per table" },
      { title: "Silver", detail: "One Databricks framework maps every source and release to a canonical model", accent: true },
      { title: "Gold", detail: "Synapse snowflake schema, group business rules applied once" },
      { title: "Power BI", detail: "One governed sales view, row-level security by role" },
    ],
    challenges: [
      ["A platform hard-coded to one ERP release", "Kept its medallion structure and governance; removed every assumption about the source schema"],
      ["JD Edwards 8.11, 9.0 and 9.2 differ from one another", "Release-specific mappings inside one framework, so a new release is configuration, not new code"],
      ["Source tables with no declared primary keys", "Business keys inferred from the data and tested for uniqueness and completeness before any merge"],
      ["Moving only what changed, four times a day in production", "Last-amended watermarks where reliable, phase-aware watermarks for quotes and orders, full loads where nothing is reliable"],
      ["Document numbers that change as a quote becomes an order and an invoice", "Lifecycle phases profiled first; every document linked back to the quote it started as"],
      ["Two legal entities sharing one ERP database", "Inter-company rules in the model: internal transactions excluded, shared costs reported at the agreed share, summary rows ignored"],
      ["Upstream schemas change without warning", "Schema drift detected and handled without failing the pipeline"],
      ["Enterprise risk of a big-bang rollout", "Pilot on one medium-complexity operating company, then two-week sprints through nine environments with promotion gates"],
    ],
    sameClient: { id: "global-lead-time", label: "Also for this client: one lead time across four supply sites" },
  },
  "governed-finance-semantic-layer": {
    context: "Listed Indian engineering manufacturer · 6 business groups · 334 profit centers",
    glance: [
      ["Client", "Listed Indian engineering manufacturer"],
      ["Organization", "6 business groups, 21 business units, 334 profit centers"],
      ["Data", "52M+ SAP line items across 2,714 general ledger codes"],
      ["Pipeline", "SAP → AWS S3 → AWS Glue → Amazon Redshift → Power BI"],
      ["Accelerator", "IncLever: audit engine and governed question answering"],
    ],
    highlights: [
      { value: "20", label: "Finance metrics, each with its evidence" },
      { value: "4", label: "Unsafe metrics blocked, not guessed" },
      { value: "134", label: "Audit rules generated from the layer" },
      { value: "100%", label: "Formula match on 16,603 rows" },
    ],
    flowTitle: "From hidden logic to governed answers",
    flow: [
      { title: "Finance data", detail: "Logic in dashboard formulas and people's heads" },
      { title: "Semantic layer", detail: "Evidence-first: every claim tiered, unsafe metrics blocked", accent: true },
      { title: "IncLever audit", detail: "Checks the data and the layer; every verdict replayable", accent: true },
      { title: "Governed answers", detail: "Plain-English finance questions, answered or refused with a reason" },
    ],
    challenges: [
      ["YTD figures look additive but are cumulative", "A restriction blocks summing them; questions that would need it are refused"],
      ["The business documents contradicted themselves", "The metric was blocked and escalated to its owner, not guessed"],
      ["AI could rubber-stamp its own conclusions", "An isolated challenger agent seeded only with source documents, a human in the loop"],
      ["A wrong synonym gives a confident wrong answer", "Unreliable synonyms deleted, restrictions kept"],
    ],
  },
  "gov-ai-pilots-to-product": {
    context: "Impact consultancy working with Indian governments · three department builds · one embedded engineer",
    glance: [
      ["Client", "Impact consultancy that embeds teams in Indian government departments"],
      ["Product", "Conversational analytics for government officers: plain-language questions, computed answers"],
      ["Builds", "An agriculture department, a rural livelihoods ministry and a state revenue department"],
      ["Team", "One InclinedPlane data engineer, embedded, about 245 hours over six weeks"],
      ["Accelerator", "IncLever's answer gate: checked catalogue, refuse rather than guess"],
      ["Status", "Demos on test data; install kit tested; officer pilot next"],
    ],
    highlights: [
      { value: "92%", label: "Questions understood on a held-out test" },
      { value: "4.4 s", label: "Reply time at the 95th percentile" },
      { value: "$0.003", label: "Per question on hosted models" },
      { value: "6 wks", label: "Three pilots to one product" },
    ],
    flowTitle: "From an officer's question to an answer they can check",
    flow: [
      { title: "Officer's question", detail: "Signed in, scoped to their own district or circle" },
      { title: "Checked catalogue", detail: "The AI picks a hand-checked question; it never writes SQL", accent: true },
      { title: "Answer gate", detail: "A strong match, or “I can't answer this yet” with close alternatives", accent: true },
      { title: "Read-only answer", detail: "One area-scoped query, with what was understood shown back" },
    ],
    challenges: [
      ["Every pilot was a copy of the last one, patched", "One shared engine; each department is a small settings folder"],
      ["Pilot code lived in scattered, personal repositories", "Seven repositories audited for data and secret risks, code moved into client-owned repositories"],
      ["Officers may see only their own area", "The area comes from the login, never from the AI; queries read only through area-scoped views"],
      ["Data cannot leave government servers", "An offline install kit with self-hosted models, and an egress switch that refuses unapproved hosts"],
      ["The last demo missed its accuracy target", "A root-cause review found mostly display and data issues, fixed before any model tuning"],
    ],
  },
  "global-lead-time": {
    context: "Same FTSE-listed UK industrial group · four supply sites · 65 sales companies",
    glance: [
      ["Client", "FTSE-listed UK industrial group (same as the EMEA platform)"],
      ["Scope", "Four supply sites in Europe and South America, 65 sales companies"],
      ["Sources", "Infor LN, JD Edwards and a Power BI model, plus the product master"],
      ["Team", "One InclinedPlane engineer, end to end"],
      ["Timeline", "About 5 weeks of build, then UAT, handover and change-board approval"],
    ],
    highlights: [
      { value: "4 → 1", label: "Supply sites, one report" },
      { value: "~85%", label: "Faster model refresh" },
      { value: "107", label: "Automated checks, all passing" },
      { value: "0", label: "Failed test cases (73 run)" },
    ],
    flowTitle: "Four sites, one rulebook",
    flow: [
      { title: "4 supply sites", detail: "Three systems, working and calendar days, local item codes" },
      { title: "Common shape", detail: "One staging query per site, matched to the product master", accent: true },
      { title: "Rules as data", detail: "Conversions, minimums and thresholds in a settings table", accent: true },
      { title: "Three views", detail: "Sales, Supply and an Export page for ERP updates" },
    ],
    challenges: [
      ["The product master had no “live version” flag", "An evidence-based keep rule, confirmed by the client's data team"],
      ["One site's Delta tables were unreadable by Synapse Serverless SQL", "A Databricks Parquet snapshot with external tables; 158 columns type-checked, 0 issues"],
      ["Scope changed mid-build, twice", "Scope applied once at staging, so every page and count updated with no rework"],
      ["Free-text write-back let invalid values in", "Validated dropdown inputs, built in a copy to keep a rollback"],
    ],
    sameClient: { id: "erp-unification", label: "Also for this client: one sales platform for any ERP" },
  },
};
