import {
  Database,
  BarChart3,
  Eye,
  TrendingUp,
  Layers,
  Factory,
  GraduationCap,
  Pill,
  Zap,
  Truck,
  Battery,
  Droplet,
  Cog,
  Route,
  Landmark,
  Sun,
  Globe,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import imgRetailMfg from "@/assets/retail-manufacturing-chain.jpg";
import imgPharmaErp from "@/assets/case-pharma-erp.jpg";
import imgEnergyAudit from "@/assets/case-energy-audit.jpg";
import imgEdtech from "@/assets/case-edtech.jpg";
import imgCapitalEquipment from "@/assets/case-capital-equipment.jpg";
import imgPharmaSalesBi from "@/assets/pharma-sales-process.jpeg";
import imgEcomInventory from "@/assets/ecom-inventory-procurement.jpg";
import imgEnergyIndustrial from "@/assets/08_Energy_&_Industrial_Energy.jpg";
import imgEdtechIndustrial from "@/assets/09_EdTech_VC-Funded_Educational_Products.jpg";
import imgPharmaMnc from "@/assets/10_Pharmaceuticals_Pharmaceutical_MNC.jpg";
import imgCapitalIndus from "@/assets/11_Manufacturing_Leading_Capital_Equipment.jpg";
import imgEvBattery from "@/assets/ev-battery-predictive-maintenance.jpg";
import imgFmcgEdibleOil from "@/assets/fmcg-sunflower-oil.png";
import imgEngineForecast from "@/assets/02_Manufacturing_Demand_Forecasting.jpg";
import imgEvFleet from "@/assets/ai-driven-fleet.png";
import imgPublicSector from "@/assets/13_Public_Sector_Cultural_Heritage.jpg";
import imgSolarBi from "@/assets/project-intelligence-solar.jpg";
import imgErpUnification from "@/assets/14_Industrial_Manufacturing_ERP_Unification.jpg";

export interface CaseStudyMetric {
  value: number | string;
  suffix?: string;
  prefix?: string;
  label: string;
}

export interface CaseStudySection {
  heading: string;
  body?: string;
  bullets?: string[];
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  industry: string;
  summary: string; // 2-3 line teaser shown on the card
  icon: LucideIcon;
  image: string;
  stack?: string;
  metrics?: CaseStudyMetric[];
  sections: CaseStudySection[]; // shown in modal
}

export const caseStudies: CaseStudy[] = [
  {
    id: "retail-manufacturing-chain",
    number: "01",
    title: "Retail & Manufacturing Chain",
    industry: "Retail & Manufacturing",
    summary:
      "Modernized data operations, from real-time executive reporting to dealer intelligence, scheme automation, market basket analysis, and dealer attrition prediction.",
    icon: Factory,
    image: imgRetailMfg,
    metrics: [{ value: 30, suffix: "%", label: "Reporting time freed" }],
    sections: [
      {
        heading: "What we delivered",
        bullets: [
          "Real-time reporting across Sales & Marketing, Inventory, and Production, freeing 30% of key personnel's time previously lost to manual reporting.",
          "Equipped front-line sales teams with rich, actionable dealer intelligence at the point of engagement, sharper conversations, faster closures, stronger relationships.",
          "Automated implementation of scheme benefit policies across the dealer and distributor network, eliminating manual errors and accelerating rollout.",
          "Used Market Basket Analysis to guide dealers toward the optimal product mix and smarter in-store placement, improving sell-through and customer satisfaction.",
          "Built a dealer attrition prediction model that identifies at-risk partners in advance, enabling targeted retention before revenue is impacted.",
        ],
      },
    ],
  },
  {
    id: "engine-demand-forecast",
    number: "02",
    title: "Demand Forecasting, Engine & Power Solutions",
    industry: "Manufacturing",
    summary:
      "Benchmarked ARIMA, LSTM and ML methods against MAPE/RMSE/MAD, DeepAR+ on AWS won. Monthly forecasts now feed production planning and procurement directly.",
    icon: TrendingUp,
    image: imgEngineForecast,
    stack: "AWS, DeepAR+, Power BI",
    metrics: [{ value: 17, suffix: "%", label: "Inventory cost cut" }],
    sections: [
      {
        heading: "Background",
        body: "Volatile demand, extended material lead times, and intense competition exposed the limits of the existing forecasting approach, costly stockouts, excess inventory, and missed expectations. The mandate: a forecasting system accurate enough to fix all three.",
      },
      {
        heading: "Our approach",
        body: "We benchmarked ARIMA (classical), LSTM (deep learning), and ML ensembles against MAPE, RMSE, and MAD. DeepAR+ won, its ability to learn seasonal patterns and use correlated time series across product lines made it uniquely suited to the client's environment.",
      },
      {
        heading: "Implementation",
        body: "DeepAR+ deployed on AWS for scalability. Monthly forecasts feed production planning and procurement. A Power BI dashboard gives planners and ops teams real-time visibility into accuracy and inventory projections.",
      },
      {
        heading: "Results & road ahead",
        bullets: [
          "17% reduction in inventory holding costs, direct outcome of more accurate demand signals.",
          "Planned: integration of Marketing data streams and customer-submitted forecasts for a continuously learning planning engine.",
        ],
      },
    ],
  },
  {
    id: "ev-battery-predictive",
    number: "03",
    title: "Predictive Maintenance of EV Batteries",
    industry: "Mobility / IoT",
    summary:
      "Built a multi-class classifier on IoT vitals from a Battery-as-a-Service fleet, predicting failures before they occur with 98%+ accuracy and balanced precision/recall.",
    icon: Battery,
    image: imgEvBattery,
    stack: "IoT, Python, SMOTE, Multi-class Classification",
    metrics: [
      { value: 98, suffix: "%+", label: "Overall accuracy" },
      { value: "0.78–0.82", label: "Precision / Recall / F1" },
    ],
    sections: [
      {
        heading: "Background",
        body: "A leading Battery-as-a-Service operator partnered with us to predict battery failures before they occur, anchored on real-time IoT vitals and pre-determined safe-operation thresholds.",
      },
      {
        heading: "Our approach",
        body: "We engineered predictive features from raw IoT data, recharge cycles, threshold breach frequency, intervals between breaches, and breach durations. Every data point was labeled Healthy, Warning, or Breached, creating a supervised dataset capturing the full spectrum of battery behavior. A multi-class classifier was trained to identify at-risk batteries in real time.",
      },
      {
        heading: "Successes & challenges",
        body: "Visualizing breach patterns confirmed the core hypothesis, Warning carries a statistically significant relationship with Breached. Severe class imbalance was addressed using SMOTE, synthetically enriching the minority class without compromising integrity.",
      },
      {
        heading: "Results",
        bullets: [
          "98%+ overall accuracy on a heavily imbalanced dataset.",
          "Precision, Recall, F1 in the 0.78–0.82 range, real-world reliability without false-alarm overload.",
          "Conclusive proof: failures are predictable, enabling a shift from reactive to preemptive maintenance.",
        ],
      },
    ],
  },
  {
    id: "fmcg-edible-oil",
    number: "04",
    title: "Primary, Secondary & Field Efforts, FMCG",
    industry: "FMCG",
    summary:
      "Unified SAP, DMS and SFA into a single AWS Redshift warehouse with Tableau, refreshed 4× daily, giving the Sales Head one view of primary, secondary and field-force performance.",
    icon: Droplet,
    image: imgFmcgEdibleOil,
    stack: "AWS Redshift, Tableau",
    metrics: [
      { value: 15, suffix: "%", label: "Sales efficiency" },
      { value: 25, suffix: "%", label: "Route adherence" },
      { value: 27, suffix: "%", label: "TAT reduction" },
    ],
    sections: [
      {
        heading: "About the client",
        body: "India's foremost producer of sunflower oil, 50+ years of heritage, 1,000+ employees, FMCG distribution across multiple states.",
      },
      {
        heading: "The challenge",
        body: "Sales data lived in three disconnected systems, SAP (primary sales), DMS (secondary), and SFA (field). The Sales Head had no unified view: primary-to-secondary conversion, fulfilment efficiency, TAT, field productivity, and route adherence all went unanswered daily.",
      },
      {
        heading: "Our solution",
        body: "A unified Data Warehouse on AWS Redshift integrating SAP, DMS, and SFA. A data engineering pipeline loads all three sources on schedule. Tableau dashboards mirrored existing business processes, refreshed four times a day.",
      },
      {
        heading: "The impact",
        bullets: [
          "15% increase in sales efficiency, real-time visibility into field force efforts and attendance enabling proactive intervention.",
          "25% improvement in route adherence, stronger compliance and consistent customer visits.",
          "15% improvement in order fulfilment rate.",
          "27% reduction in order fulfilment turnaround time.",
        ],
      },
    ],
  },
  {
    id: "ev-fleet-scheduling",
    number: "05",
    title: "AI-Driven Fleet Scheduling, Electric Cabs",
    industry: "Logistics & Mobility",
    summary:
      "A hybrid optimization engine, Genetic Algorithms, Tabu Search, and Simulated Annealing, that allocates EV cabs across pick-up/drop trips while respecting battery, driver, and operational constraints in real time.",
    icon: Route,
    image: imgEvFleet,
    stack: "Genetic Algorithms, Tabu Search, Simulated Annealing",
    metrics: [
      { value: 9, suffix: "+", label: "Hard constraints solved per allocation" },
      { value: 100, suffix: "%", label: "Battery-aware trip assignments" },
      { value: 24, suffix: "/7", label: "Live telematics-driven scheduling" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: "Allocate EV cabs across a continuous stream of pick-up/drop trips, at depot and in transit, to maximize fleet utilization and minimize dead miles. Battery charge is a primary driver of every allocation: no cab is assigned a trip it can't physically complete.",
      },
      {
        heading: "The constraints",
        bullets: [
          "Battery sufficiency for the full trip.",
          "Driver working hours, every allocation within scheduled shift.",
          "Vehicle type compliance and campus-specific designations.",
          "Escort trips originate from campus; cab returns immediately after drop.",
          "Company-mandated occupancy limits respected per trip.",
          "5-minute pick-up buffer for boarding.",
          "Equitable distance distribution across the fleet.",
          "Mid-schedule disruption minimization on cab unavailability.",
          "Intelligent fast/slow charging scheduling.",
        ],
      },
      {
        heading: "Our solution",
        body: "A hybrid optimization strategy combining mathematical programming with advanced heuristics:",
        bullets: [
          "Genetic Algorithms, evolutionary search across large solution spaces.",
          "Tabu Search, memory-based local search avoiding revisits to explored solutions.",
          "Simulated Annealing, probabilistic moves to escape local optima and converge globally.",
        ],
      },
      {
        heading: "Outcome",
        body: "A fully automated, optimized scheduling engine handling real-world complexity, live telematics, dynamic repositioning, and multi-constraint allocation, at the speed and scale operations demand.",
      },
    ],
  },
  {
    id: "pharma-sales-bi",
    number: "06",
    title: "Sales Process Optimization, Pharmaceutical",
    industry: "Pharmaceuticals",
    summary:
      "Replaced manual, weekly Excel reporting with an automated Tableau BI platform, cutting cost, accelerating decisions, and giving managers field-force data down to each rep.",
    icon: BarChart3,
    image: imgPharmaSalesBi,
    stack: "Tableau",
    metrics: [
      { value: "100%", label: "Automated weekly reporting" },
      { value: "Rep-level", label: "Field-force drill-down" },
      { value: "Real-time", label: "KPI refresh cadence" },
      { value: "100s", label: "Senior hours reclaimed" },
    ],
    sections: [
      {
        heading: "The challenges",
        bullets: [
          "Manual, time-consuming weekly Excel reporting consuming senior employees' time.",
          "Compromised data accuracy from manual crunching at every stage.",
          "Delayed decision-making, leadership consistently acting on outdated data.",
          "Limited analytical depth, no slice-and-dice across departments, territories, or reps.",
        ],
      },
      {
        heading: "Our solution",
        body: "A full BI build: requirement gathering, multi-source data integration, dynamic visualization, and automated refresh. Tableau served as the BI platform of choice, replacing static spreadsheets with living, actionable intelligence.",
      },
      {
        heading: "Impact & benefits",
        bullets: [
          "Deeper sales intelligence: visibility into customer-facing days, F2F calls, remote calls, and coaching days, drill-down to the rep level.",
          "Right-time information delivery: KPIs refreshed at frequencies aligned to business need, real-time for operational, scheduled for strategic.",
          "Measurable productivity gains from daily visibility and proactive decision-making.",
          "Hundreds of hours reclaimed from manual data processing, senior talent freed for strategic work.",
        ],
      },
    ],
  },
  {
    id: "ecom-inventory",
    number: "07",
    title: "Inventory & Procurement Optimization, E-Commerce",
    industry: "E-Commerce",
    summary:
      "Hundreds of thousands of SKUs, multiple vendors, volatile demand. We built an Inventory Ageing & PO dashboard on AWS + Power BI that reshaped procurement strategy.",
    icon: Layers,
    image: imgEcomInventory,
    stack: "AWS, Power BI",
    metrics: [
      { value: 24, suffix: "%", label: "Stock-out reduction" },
      { value: 17, suffix: "%", label: "Inventory value cut" },
    ],
    sections: [
      {
        heading: "The challenge",
        body: "Operating at the scale of hundreds of thousands of SKUs, across private label and third-party brands, the company needed to forecast demand and place POs precisely, while accounting for seasonality, promos, and varying lead times. They also needed clarity on vendor quality (sellable vs. unsellable) and inventory ageing cost.",
      },
      {
        heading: "Our solution",
        body: "An Inventory Ageing and Purchase Order dashboard. Data unified in a warehouse on AWS, with a Power BI front-end delivering real-time visibility across procurement.",
        bullets: [
          "Sellable vs. non-sellable inventory at vendor and SKU level.",
          "Inventory ageing by quantity and cost, bucketed to prioritize action on slow-moving stock.",
          "Historically non-performing SKUs to inform smarter future purchases.",
          "Pareto analysis of the long-tail SKU base, vendor consolidation and PO rationalization.",
        ],
      },
      {
        heading: "The results",
        bullets: [
          "Stock-outs reduced by 24% across the portfolio.",
          "Holding inventory value reduced by 17%, significant working capital freed.",
          "Procurement operations streamlined through automation, reactive firefighting replaced with proactive strategy.",
        ],
      },
    ],
  },
  {
    id: "energy-audit",
    number: "08",
    title: "Energy Audit & Maintenance Engineering",
    industry: "Energy & Industrial",
    summary:
      "Brought data-driven precision to one of the industry's hardest problems, minimizing equipment losses and detecting infrastructure failures before they become costly disasters.",
    icon: Zap,
    image: imgEnergyIndustrial,
    stack: "Cloud Data Warehouse, Tableau, Audio Analytics",
    metrics: [
      { value: 11, label: "Aberration types" },
      { value: 30, suffix: "+ yrs", label: "Data consolidated" },
    ],
    sections: [
      {
        heading: "What we delivered",
        bullets: [
          "An analytics-based decision-making framework deployed across leading oil refineries nationwide, addressing 11 distinct types of equipment aberrations and reducing losses tied to undetected failures.",
          "An audio analytics system that automatically identifies leak type and size by analyzing ultrasound frequency patterns, real-time, non-invasive detection that replaces guesswork with precision.",
        ],
      },
      {
        heading: "How we executed it",
        body: "We stood up scalable cloud infrastructure to consolidate over 30 years of unorganized data, spanning multiple formats and siloed across departments. We digitized capture across structured and unstructured sources (including audio), implemented rigorous data quality monitoring, and built a data warehouse to serve as the analytics backbone. A Tableau-powered visualization environment shifted the organization's culture from instinct-driven to evidence-based.",
      },
    ],
  },
  {
    id: "vc-edtech",
    number: "09",
    title: "VC-Funded Educational Products Company",
    industry: "EdTech",
    summary:
      "Established a solid Business Intelligence foundation, bringing structure, clarity, and foresight to data that was previously scattered, manual, and impossible to act on at speed.",
    icon: GraduationCap,
    image: imgEdtechIndustrial,
    stack: "Tableau, Data Warehouse",
    sections: [
      {
        heading: "Data sourcing & management",
        bullets: [
          "Integrated transactional data from school-level ERPs, finance and accounting systems, and legacy manual reporting, consolidating fragmented data into a single source of truth.",
          "Standardized and cleansed inputs across structured and unstructured sources, ensuring consistency, completeness, and confidence in every report downstream.",
        ],
      },
      {
        heading: "Analytics",
        bullets: [
          "In-depth KPI consulting across organizational levels, moving from vanity numbers to decisions-grade intelligence aligned across leadership, operations, and academic teams.",
          "Architected a unified Data Warehouse, the analytical backbone for both day-to-day monitoring and long-term strategic planning.",
        ],
      },
      {
        heading: "Visualization",
        bullets: [
          "Descriptive and predictive analytics surfaced insights into student learning outcomes and financial performance, what happened, and what is likely to happen next.",
          "A secure, private Tableau monitoring dashboard, a browser-based, real-time window into the metrics that drive academic and business success.",
        ],
      },
    ],
  },
  {
    id: "pharma-mnc",
    number: "10",
    title: "Pharmaceutical MNC, Sales ERP Analytics",
    industry: "Pharmaceuticals",
    summary:
      "Built an analytics layer on top of Sales ERP, turning raw transactional data into strategic intelligence across operations, tactics, and strategy.",
    icon: Pill,
    image: imgPharmaMnc,
    stack: "Tableau",
    sections: [
      {
        heading: "Data sourcing & management",
        body: "Established reliable data pipelines directly from enterprise-grade Sales ERP systems, ensuring clean, consistent, and audit-ready data as the foundation for all analytics.",
      },
      {
        heading: "Analytics",
        bullets: [
          "Applied advanced route optimization algorithms to maximize field sales efficiency, reducing travel overhead while improving territory coverage and rep productivity.",
          "In-depth Sales vs. Efforts analysis to identify the precise combination of activities that drive peak performance, blending descriptive and predictive analytics to measure brand health and rep effectiveness.",
        ],
      },
      {
        heading: "Visualization",
        bullets: [
          "Operational, tactical, and strategic dashboards on a browser-based Tableau platform, a clear, real-time view of the metrics that matter at every level.",
          "Intelligent threshold-based alerts that notify decision-makers the moment critical metrics deviate, enabling proactive responses before issues escalate.",
        ],
      },
    ],
  },
  {
    id: "capital-equipment",
    number: "11",
    title: "Leading Capital Equipment Manufacturer",
    industry: "Manufacturing",
    summary:
      "Laid the data management groundwork demanded by growth, ERP implementation, process mapping, and the governance structures needed to sustain data quality at scale.",
    icon: Cog,
    image: imgCapitalIndus,
    stack: "Tableau, OpenRefine, Data Wrangler",
    sections: [
      {
        heading: "Data sourcing & management",
        bullets: [
          "Led the ERP implementation across Inventory and Purchase, a structured, standardized approach to data capture from day one.",
          "Mapped existing capture processes, identifying critical gaps silently undermining operational accuracy and reporting reliability.",
        ],
      },
      {
        heading: "Analytics & data management",
        bullets: [
          "Data storage and organization across Inventory, Purchase, and Manufacturing, coherent, scalable architecture for ops and reporting.",
          "Data sanitization using OpenRefine and Data Wrangler, cleansed, standardized, and enriched across departments.",
          "Formal data governance: dedicated departmental stewards and structured audit processes, ongoing data quality owned and continuously improved at the source.",
        ],
      },
      {
        heading: "Visualization",
        bullets: [
          "Tableau dashboards tracked ERP adoption progress in real time, clear visibility into rollout milestones and early identification of data aberrations.",
        ],
      },
    ],
  },
  {
    id: "solar-bi",
    number: "12",
    title: "Project Intelligence, Solar Infrastructure",
    industry: "Renewables",
    summary:
      "A Tableau BI solution unifying Engineering, Procurement, Construction, and Net Metering data, giving leadership real-time delay impact, supplier dependency, and target-vs-actual visibility.",
    icon: Sun,
    image: imgSolarBi,
    stack: "Tableau",
    sections: [
      {
        heading: "About the client",
        body: "A high-growth solar infrastructure company executing large-scale renewable projects for state and federal governments, precision required across Engineering, Procurement, Construction, and Net Metering.",
      },
      {
        heading: "The challenge",
        bullets: [
          "Procurement/construction risk and knock-on effects on project timelines.",
          "Supplier dependency and concentration of procurement value.",
          "Live status of every material in the procurement pipeline.",
          "Target vs. actual completion at week, month, and quarter level.",
          "Cost and quality benchmarks for construction activities.",
        ],
      },
      {
        heading: "Our solution",
        body: "A Tableau-based BI solution unifying disparate data sources, purpose-built for the operational rhythm of large-scale infrastructure project management.",
        bullets: [
          "Delay impact analysis, real-time view of expected delays and cascading effects.",
          "Supplier dependency mapping, concentration risks and strategic sourcing decisions.",
          "Procurement stage tracking, activity-level visibility from order to delivery.",
          "Target vs. actual progress monitoring, week, month, and quarter cadence.",
          "Cost & quality dashboards, speed of execution never at the expense of standards.",
        ],
      },
    ],
  },
  {
    id: "cultural-heritage",
    number: "14",
    title: "Cultural Heritage Analytics, Govt. (Middle East)",
    industry: "Public Sector",
    summary:
      "Dynamic geographic visualizations correlating population, historical landmarks, and proposed sites, turning intuition-led cultural site planning into evidence-based strategy.",
    icon: Landmark,
    image: imgPublicSector,
    sections: [
      {
        heading: "The challenge",
        body: "As the authority planned future cultural site development, decision-makers needed a clear visual understanding of how population distribution, existing landmarks, and proposed sites related geographically and strategically, to prevent misaligned resource allocation.",
      },
      {
        heading: "Our solution",
        bullets: [
          "Plan future cultural site developments with confidence, proposed sites layered against population data and historical landmark density.",
          "Identify underserved regions where cultural infrastructure was sparse relative to population, for more equitable development.",
          "Correlate geographic and demographic data to prioritize investments that maximize cultural reach and heritage preservation.",
        ],
      },
    ],
  },
  {
    id: "erp-unification",
    number: "14",
    title: "A Schema-Agnostic Sales Platform for a FTSE-Listed Industrial Group",
    industry: "Industrial Manufacturing",
    summary:
      "For a FTSE-listed UK industrial group with revenue in the billions, we rebuilt a single-ERP Azure platform so it takes data from any ERP or CRM. 15 EMEA operating companies in 15 countries, on 8 distinct ERP types including three JD Edwards releases, now feed one canonical sales and opportunity model at 80M+ rows per ETL cycle. Asia, the Americas and new data domains are planned for 2027.",
    icon: Globe,
    image: imgErpUnification,
    stack: "Azure Data Factory, Azure Databricks, Azure Synapse Analytics, Power BI, Azure DevOps, Azure Key Vault",
    metrics: [
      { value: "8", label: "Distinct ERP types in one model" },
      { value: "15", label: "Operating companies, 15 countries" },
      { value: "80M+", label: "Rows per ETL cycle, 4 cycles a day in production" },
      { value: "2–3", suffix: " wks", label: "To onboard a known ERP" },
    ],
    sections: [
      {
        heading: "Client context",
        body: "A FTSE-listed UK industrial group with revenue in the billions, operating in 80 to 90 countries through semi-autonomous operating companies, each running whichever ERP was common locally when it was set up. Our scope: sales and opportunity data for the EMEA division.",
      },
      {
        heading: "The challenge",
        bullets: [
          "25 to 30 EMEA operating companies, one per country, on many different ERPs: even JD Edwards came in three releases (8.11, 9.0 and 9.2) that differ from one another.",
          "The existing platform was hard-coded to one ERP release and one CRM, so operating companies on any other system were invisible to it.",
          "Sources never built for analytics: no declared keys, document numbers that change through the order lifecycle, and several legal entities in one database.",
          "Regional leaders assembled sales performance by hand from 15 to 20 dashboards, emailed reports and spreadsheets.",
        ],
      },
      {
        heading: "What we built",
        body: "A schema-agnostic medallion platform on Azure. One parameterized Databricks framework maps every source, whatever the ERP or release, into one canonical sales and opportunity model with the group's business rules built in, feeding a Synapse warehouse and Power BI with row-level security.",
      },
      {
        heading: "Business impact",
        bullets: [
          "15 operating companies in 15 countries, on 8 distinct ERP types, in one sales model, refreshed four times a day in production.",
          "80M+ rows per ETL cycle; 15 to 20 reporting surfaces replaced by one governed report.",
          "A new operating company onboards in 2 to 3 weeks on a known ERP, 4 to 6 weeks on a new one.",
          "Named at the client's town hall as its highest-impact program, for business value and for the load it took off engineering.",
          "Planned for 2027: operating companies in Asia and the Americas, and new data domains such as supplier and product data.",
        ],
      },
    ],
  },
  {
    id: "global-lead-time",
    number: "15",
    title: "Consolidated Lead Time Report Across Four Supply Sites",
    industry: "Industrial Manufacturing",
    summary:
      "For the same FTSE-listed UK industrial group, one engineer unified lead times from four supply sites on three different systems into one governed Power BI model: calendar days, one set of rules, five refreshes a day, live after about five weeks of build.",
    icon: Layers,
    image: imgCapitalIndus,
    stack: "Azure Databricks, Synapse Serverless SQL, Power BI dataflows (Fabric), Power BI semantic model, Fabric SQL database",
    metrics: [
      { value: "4 → 1", label: "Supply sites, one report" },
      { value: "~85%", label: "Faster model refresh" },
      { value: "107", label: "Automated quality checks" },
      { value: "0", label: "Failed test cases (73 run)" },
    ],
    sections: [
      {
        heading: "Client context",
        body: "Sales companies across EMEA quote delivery dates to customers, but each of four supply sites held lead times in its own system, units and item codes.",
      },
      {
        heading: "What we built",
        body: "One governed Power BI model that stages every site into a common shape, matches each item to the product master, and applies the agreed rules at every refresh.",
      },
      {
        heading: "Business impact",
        bullets: [
          "One source of truth for lead times, in calendar days, with the same rules everywhere.",
          "Model refresh cut from about 47 minutes to 6 to 8.",
          "Released to production after change-board approval, with no issues reported.",
        ],
      },
    ],
  },
  {
    id: "governed-finance-semantic-layer",
    number: "16",
    title: "A Governed Finance Semantic Layer, Audited by IncLever",
    industry: "Industrial Manufacturing",
    summary:
      "For a listed Indian engineering manufacturer, we turned finance logic that lived in dashboard formulas and people's heads into a governed semantic layer, then put IncLever on top to audit the data and answer finance questions without inventing its own logic.",
    icon: Database,
    image: imgEngineForecast,
    stack: "SAP (OData), AWS S3, AWS Glue, Amazon Redshift, Power BI, OSI semantic layer (YAML), IncLever",
    metrics: [
      { value: "20", label: "Finance metrics, each with evidence" },
      { value: "134", label: "Audit rules generated from the layer" },
      { value: "100%", label: "Formula match on 16,603 rows" },
      { value: "52M+", label: "SAP line items in scope" },
    ],
    sections: [
      {
        heading: "Client context",
        body: "A listed engineering manufacturer with 6 business groups, 21 business units and 334 profit centers, whose monthly management P&L we had already automated from SAP to Power BI.",
      },
      {
        heading: "What we built",
        body: "An evidence-first semantic layer: 20 finance metrics, each claim tied to its evidence, with unsafe metrics blocked rather than guessed. IncLever audits the data and the layer, and answers questions inside it.",
      },
      {
        heading: "Business impact",
        bullets: [
          "Finance logic made explicit and governed, readable by dashboards and AI agents alike.",
          "134 audit rules generated from the layer, each resolving to a named human owner.",
          "Questions an AI can't answer safely are refused and logged, not answered wrong.",
        ],
      },
    ],
  },
  {
    // Source: the delivery team's case study (technical and website
    // versions, status 18 Nov 2026). Client, departments and product name
    // withheld, as in the website version.
    id: "gov-ai-pilots-to-product",
    number: "17",
    title: "Government AI Pilots to One Product",
    industry: "Public Sector",
    summary:
      "For an impact consultancy that works with Indian governments, one embedded InclinedPlane engineer turned three copy-and-patch AI pilots into a single conversational analytics product in six weeks: answers officers can check, access limited to each officer's area, and a tested install kit for government servers.",
    icon: Landmark,
    image: imgPublicSector,
    stack: "Python, FastAPI, DuckDB, PostgreSQL, React, Docker, vLLM, self-hosted open-weight models, IncLever answer gate",
    metrics: [
      { value: "92%", label: "Questions understood on a held-out test" },
      { value: "4.4 s", label: "Reply time at the 95th percentile" },
      { value: "$0.003", label: "Per question on hosted models" },
      { value: "6 wks", label: "Three pilots to one product" },
    ],
    sections: [
      {
        heading: "Client context",
        body: "An impact consultancy that embeds teams in Indian government departments, with a conversational analytics product that lets officers ask questions of their department's data in plain language.",
      },
      {
        heading: "What we built",
        body: "One shared engine with a small settings folder per department, an answer layer that matches each question to a hand-checked catalogue instead of letting the AI write queries, eight layers of data guardrails, and an offline install kit for government servers.",
      },
      {
        heading: "Business impact",
        bullets: [
          "Three separate pilots became one product in six weeks.",
          "92% of held-out test questions understood correctly; every hand-checked answer matched.",
          "A new department now takes an estimated 2 to 3 days to set up, against 5 to 7.",
        ],
      },
    ],
  },
];

// Re-export icons used so the unused import warnings stay quiet.
export { Database, Eye };
