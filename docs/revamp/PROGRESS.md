# Website revamp: progress tracker

**Read this first when you pick up the revamp in a new session.** It records what
is finished, what is in progress, what is left, and every decision already made,
so nobody re-does or re-litigates work. Update it in the same commit as the work
it describes.

Last updated: 2026-11-22 (session 3)

---

## 1. How to resume (for a new Claude / engineer session)

1. Check out `revamp` and pull: `git checkout revamp && git pull`.
2. Read, in this order:
   - this file (status and decisions)
   - `DESIGN_NOTES.md` (design decisions, route map, open questions)
   - `CLAUDE.md` (build pipeline and SEO contracts; still authoritative)
   - `CONTRIBUTING.md` (branch/PR/deploy workflow)
3. Reference inputs (kept **outside** the repo; the repo is public, so internal
   notes must not be committed). The user feeds these in:
   - `inclinedplane-website-context.md`: the brief and **source of truth** for
     messaging, voice, claims policy, design system and page specs
   - `InclinedPlane_Homepage.html`: the founder's homepage, the visual base
   - `InclinedPlane Design Docs/`: logo files (already exported into
     `public/brand/`, see section 4)
4. Pick the next unchecked item in section 6 and keep the checklist current.

## 2. Repo, branches, deploys (current state)

| Thing | State |
|---|---|
| Single repo | `InclinedPlane-AI/inclinedplane` (public). Everyone works here; no forks. |
| `main` | Production → inclinedplane.com via `.github/workflows/deploy.yml` (unchanged). |
| `revamp` | Long-lived redesign branch. Protected: PR + 1 approval (admins can bypass). |
| Feature work | `feat/<thing>` branched from `revamp` → PR into `revamp`. |
| Staging deploy | (PR #11) `.github/workflows/deploy-staging.yml`: push to `revamp` → staging; PR → preview URL comment. Vercel project `inclinedplane-staging` in the **same Vercel account as production**, created on first run with the existing secrets. All staging responses are `noindex`. |
| Lovable | Retired (user, 2026-11-21). No more direct writes to `main`. |
| Old personal preview | `inclinedplane-lac.vercel.app` (user's personal Vercel Hobby account). Retire once staging is live. |

### Blocked on a human (do these, then tick)

- [x] `workflow` scope granted to the GitHub CLI.
- [x] **Merge PR #10** (CI fix → `main`), merged. Production deploys have failed since 16 Nov 2026
      because `ubuntu-latest` moved to 26.04; PR #9's content is not live until this merges.
- [x] PR #11 (staging workflow → `revamp`) opened; its first run passed: the existing
      `VERCEL_TOKEN` is account-scoped, the `inclinedplane-staging` project now exists in the
      production Vercel account, previews are public, `/services` 308s, `X-Robots-Tag: noindex` set.
      First preview: https://inclinedplane-staging-co8o32k3j-inclined-planes-projects.vercel.app
- [x] **Approve + merge PR #11**, merged; staging is live at https://inclinedplane-staging.vercel.app.
      The push to `revamp` then deploys the stable staging URL (the staging project's
      production domain, expected `https://inclinedplane-staging.vercel.app`; confirm in the Actions summary).
- [ ] Add the two engineers to the GitHub org with write access (start Monday 2026-11-23).
- [ ] Protect `main` (PR + 1 approval) now that Lovable is retired.
- [ ] Retire the personal-account preview project (`inclinedplane-lac.vercel.app`) and delete the local `.vercel/` link to it.
- [ ] After staging is live, add the staging build as a required status check on `revamp`.
- [x] Calendly connected: `calendly.com/keerthana-inclinedplane/ai-data-readiness-assessment` (2026-11-22).
- [ ] Optional: Calendly event → confirmation page → redirect to `https://inclinedplane.com/assessment/thank-you` (pass event details) for bookings made outside the site. Only after launch; may need a paid Calendly plan.

## 3. Decisions already made (don't re-ask)

- **Source of truth:** `inclinedplane-website-context.md` + the founder's homepage HTML.
  (Not the "Website_Rationale" files.)
- **Pages/URLs:** Claude decides what's best for SEO/UX. Keep existing URLs where they
  still fit; 301 anything renamed (via `vercel.json` redirects, which
  `scripts/vercel-output.mjs` carries into prebuilt deploys). Route map: `DESIGN_NOTES.md`.
- **Case studies (updated 2026-11-22, session 3):** 16 case studies. Featured on home and
  at the top of /case-studies: the schema-agnostic EMEA platform for a FTSE-listed UK
  industrial group (`erp-unification`, rewritten from the team's new EMEA platform write-up; same URL)
  and the governed finance semantic layer with IncLever (`governed-finance-semantic-layer`,
  new). Also new: `global-lead-time` (same FTSE-listed client). Edible oil is no longer
  featured. All anonymized: no client or internal system names.
- **Booking (revised 2026-11-22 from the founder's updated homepage file):** calendar
  first (Calendly free plan, inline embed), then three optional questions (role,
  platform, blocker) posted to Formspree (`xwvnakbz`) with the booking IDs, then
  "You're booked". Fallback "Can't find a time?" form. No HubSpot. Calendly URL is a
  placeholder in `src/content/site.ts`; set `calendarConfigured: true` when real.
- **Checklist lead magnet:** one-page PDF (draft v0.1, founder reviewing), email →
  instant download. Edit `src/content/checklist.json`, rebuild with
  `node scripts/build-checklist-pdf.mjs`, commit the PDF.
- **Name spelling:** "IncLever" (capital L) per the brief, everywhere.
- **Founder edits (2026-11-27):** Keerthana changes the site herself through Claude Code ("Keerthana mode", `docs/revamp/FOUNDER_MODE.md`, command `/keerthana`): her own branch, local preview, a PR into `revamp` per batch with a plain-English change list. Her PRs don't update this file. Replaces the review-rounds process (PR #23 closed; its one change, the confirmed Contact addresses, is PR #26).
- **Theme:** light only (founder decision). Dark surfaces only for deliberate moments.
- **Imagery (Mohan, 2026-12-03; departs from the brief's "no stock photos"):** industries and case studies get quiet photography from Unsplash (free Unsplash License only, never Unsplash+), shown in greyscale, with no people, no visible logos and nothing that identifies a client or a specific place. Files are WebP in `public/industries/` and `public/case-studies/` (800 and 1600 wide); each entry keeps its Unsplash `source` URL. Case studies without a photo fall back to a brand-made visual (`CaseVisual`: the tile pattern with the four-step incline, lit for the capabilities shown).
- **Chat widget:** removed (rationale drops the placeholder chatbot).
- **Unverified claims:** wrapped with `verified: false` in content files. Staging
  (`VITE_SITE_ENV=staging`) shows a "Verify before launch" badge; production
  builds hide unverified items (see `src/content/verify.ts`).

## 4. Brand assets (exported, in `public/`)

| File | Source | Use |
|---|---|---|
| `brand/logo-primary.png` | `incpl_primarylogo_AW.png` | Header, light footer (the founder's template uses the stacked logo in the header) |
| `brand/logo-primary-inverse.png` | `incpl_primarylogo_inverseAW.png` | On black surfaces |
| `brand/logo-horizontal.png` | `incpl_logoHorizontal_fullcolourAW.png` | Compact/mobile header, emails |
| `brand/logo-primary-large.png` | `incpl_primarylogo_AW.png` | OG images, About |
| `brand/icon-{32,180,192,512}.png` | `incpl_favicon_AW.png` | Favicon, apple-touch, PWA |
| `brand/pattern-light.png` | founder HTML | Interlocked "i" texture (light) |
| `brand/pattern-strip.png` | founder HTML | Full-width hero/footer strip (dark + orange i) |
| `media/inclever-demo.mp4` + poster | founder HTML | IncLever demo clip (labeled "sample data") |
| `fonts/google-sans-flex.woff2` | founder HTML | Google Sans Flex (variable, subset), self-hosted |

Not used on the web: `InclinedPlane_masterlogo_fullcolourAW.png` (carries the retired
tagline "Data Leveraged. Growth Accelerated."), `incpl_primarylogo_fullcolourAW.jpg`
(non-transparent print copy).

## 5. Architecture of the revamp (where things live)

- `src/content/`: content as data (site config, nav, stats with `verified`, capabilities,
  case study tags/featured flags, tools, learn articles, feature flags).
- `src/components/site/`: the new design system (header, footer, layout, buttons,
  section label, incline, booking dialog, etc.). New pages use only these.
- Old components (`src/components/*.tsx`, `home/`, `case-study/`, `products/`) are
  legacy; delete each once nothing imports it.
- SEO: `scripts/seo-config.mjs` static routes must mirror each page's title/description.

## 5b. Where session 2 ended (2026-11-22)

- Merged into `revamp`: PRs #11 to #17.
- Staging: https://inclinedplane-staging.vercel.app (auto-deploys on merge to `revamp`).
- Production (`main`) is still the old design; it changes once, at launch (see the RULE in CLAUDE.md).
- Next up, from the team's pending list:
  1. Case studies: recent clients + the enterprise data unification case study.
  2. PipelineIQ demo video (MP4 + poster, same `DemoFrame` treatment as IncLever) and page refresh.
  3. Navbar and page-flow restructure.
  4. ~~Logo files~~ (session 3: added GDi, VSM Software, Noble, Arenco, Examly). Still: client permissions; real testimonials.
  5. Keerthana's sign-offs (headshot, CEO note, checklist PDF, proposed blocks) and the claims in section 6b.
  6. Testing (real test booking, all forms), Lighthouse, protect `main`, add the two engineers.

## 5c. Session 3: navigation and page flow (2026-11-22)

Owner's brief: the nav items overlapped; make Solutions a dropdown, give context engineering its own page, put Learn inside Capabilities, add a Resources menu and an Insights evidence page, and make sure no page is a dead end. One PR.

- **Nav:** Context Engineering · Capabilities ▾ · Solutions ▾ · Resources ▾ · About · Contact + Book. Details and rationale: DESIGN_NOTES §3 "Navigation and page flow".
- **New pages:** `/context-engineering`, `/insights`, `/resources`, `/readiness-checklist`. `/learn/what-is-context-engineering` 301s to `/context-engineering`.
- **Changed:** `/products` is labeled Solutions (both products on top, both demos); `/capabilities` has clickable pillar cards + a Learn section; the Contextualize pillar links to the explainer instead of repeating it; `/learn` opens with the interactive context-layers diagram; `/blog` is labeled Blog.
- **Interactive pieces** (all sample data, all content in the HTML): context layers (`learn/ContextLayers.tsx`), ontology explorer (`learn/OntologyExplorer.tsx`), readiness check simulator (`learn/ReadinessSim.tsx`), live-scored checklist. Articles can embed them with a `widget` block in `learn.ts`.
- **New explainer:** "Why AI agents give wrong answers on enterprise data" (brief §6.3 #4).
- **Flow check:** `scripts/check-flow.mjs` runs at the end of `npm run build` and fails on dead ends or orphans. Build now ends "50 ok … 0 failed" then "[flow] 50 pages checked: 0 dead end(s), 0 orphan(s)".
- **Decisions taken by default** (owner didn't answer; change if wanted): kept `/products` URLs under the "Solutions" label; Industries added to Resources.
- **Needs sign-off:** PipelineIQ in the Solutions menu (brief §7.5 said off main nav until approved); every Insights figure (29, `verified: false`) needs a person to open its link; Gartner/McKinsey/Snowflake originals blocked automated checks, so they link to the reporting page plus the original.

## 5d. Session 3: featured case studies (2026-11-22)

- `erp-unification` rewritten from the team's EMEA platform write-up (FTSE-listed UK industrial group, revenue in the billions; no client, platform or table names). Kept the URL instead of adding a duplicate page for the same engagement.
- New: `governed-finance-semantic-layer` (listed Indian engineering manufacturer; Contextualize + Enable) and `global-lead-time` (same FTSE-listed group; Build, Contextualize proposed).
- Featured: those two (EMEA platform + finance layer). Shown as wide panels with key numbers and a source-to-outcome flow (`components/site/cases/FeaturedCase.tsx`), on home and /case-studies.
- Detail pages with a story entry (`src/content/caseStudyStories.ts`) add an "At a glance" band, the flow diagram, a challenges table and a "same client" link.

## 5e. Session 3: product pages (2026-11-22)

- **PipelineIQ** rebuilt as one story, the four questions after a failed night (what failed: live → why → what does it break → how do we fix it). Hero: the recorded portal walkthrough (`public/media/pipelineiq-demo.mp4`, 27 s trimmed, 1.25×, sample client "Acme Manufacturing", labeled demo data). Chapters with one interactive piece each, ported from the old site's demos into our visual language: debug trail, signature collapse, alert storm (existing incident view), adaptive thresholds, SQL guard, persona tabs, interactive roadmap.
- **IncLever** rebuilt around four steps (check → define → answer → keep watch): demo clip in the hero, two-assistants comparison, readiness certificate, question-flow simulator (Teams chat + three gates), audit stages, tasks, surfaces, proof (finance semantic layer case study once PR #20 merges) and the trust layer with PipelineIQ.
- **Solutions hub** shows the PipelineIQ clip beside IncLever's.
- **PipelineIQ interactive sandbox** (`public/demos/pipelineiq-demo.html`, ~790 KB, self-contained, fictional client "Aldermoor Thermal Group", noindex): built in the PipelineIQ repo (`demo/build.py`, which blocks real-client words) and copied here. The page shows a screenshot and a Launch button; the file loads only on click (prefetched on hover) into a sandboxed iframe, with "open in a new tab". Rebuild there and copy again to update it. Its About page credits two team members by name (open item: team names on the site).
- Shared kit: `src/components/site/products/demoKit.tsx` (demo frame, video player that plays only on screen with a pause button and no autoplay for reduced motion, sticky chapter nav).
- **Owner's decision on the clip:** published unblurred as demo data. Some frames show real release names, Azure tenant/app IDs in error text and the real ERP list; listed in the PR for the reviewer.

## 6. Checklist

Legend: [x] done · [~] in progress · [ ] not started

### Phase 0: setup and audit
- [x] Branch `revamp` created from `feat/live-home-demos` and pushed to the org repo
- [x] Branch protection on `revamp` (PR + 1 approval, admin bypass)
- [x] Staging workflow + `scripts/vercel-output.mjs` (workflow on local branch `ci/staging-workflow`, unpushed: needs `workflow` scope)
- [x] Brand assets exported and trimmed in `public/brand/`
- [x] PROGRESS.md, DESIGN_NOTES.md, CONTRIBUTING.md, CLAUDE.md updated
- [ ] Lighthouse baseline of current production + after (record in DESIGN_NOTES §7)

### Phase 1: design system
- [x] Tokens (color, type, spacing, radii) in `src/index.css` + Tailwind `ip-*` colors
- [x] Self-hosted Google Sans Flex (from the founder file) + IBM Plex Mono via @fontsource
- [x] Content files in `src/content/` (site, stats, capabilities, tools, industries, caseStudyMeta, flags, verify, learn, assessment, inclever, pipelineiq)
- [x] Header (sticky, mobile menu), footer with pattern strip, layout with skip link
- [x] Primitives (buttons, labels, step tags, verify badge), sections (hero, CTA band, final CTA, proof strip, tools table, case study card, FAQ, IncLever card)
- [x] Verification markers: badge on staging, hidden in production; prerender prints the count
- [x] Booking dialog (form → Formspree, or Calendly), `?book=1` / `?book=calendar`, query-param prefill
- [x] Incline component (home with one rise-in, interactive tabs, mini)

### Phase 2: pages (all built; screenshots checked at 1440 and 390)
- [x] Home (founder design)
- [x] /capabilities + four capability pages (context page has "same question, two answers")
- [x] /assessment
- [x] /assessment/thank-you (booking conversion page, noindex)
- [x] /products, /products/inclever, /products/pipelineiq
- [x] /case-studies (filterable) + /case-studies/:slug template
- [x] /industries
- [x] /about
- [x] /learn + 3 explainers + glossary
- [x] /blog (Insights) + posts, /thesis
- [x] /contact, /careers, /referral, legal pages, 404
- [x] Session 3: /context-engineering, /insights, /resources, /readiness-checklist; Solutions hub; nav dropdowns; NextSteps on every page
- [x] Legacy components, pages, media and unused packages removed (bundle ~1.5 MB → ~1.0 MB)

### Phase 3: SEO / AI indexing
- [x] `seo-config.mjs` for every route (titles, descriptions ≤155, Service/FAQPage/SoftwareApplication/Article/DefinedTermSet/ItemList JSON-LD; FAQs parsed from content files)
- [x] Redirects in `vercel.json` (/services → /capabilities, /inclever → /products/inclever) + client-side `<Navigate>`
- [x] `llms.txt`, manifest, icons, new 1200×630 `og-image.png`
- [ ] Per-page OG images (currently one shared image)
- [x] SEO entries for the four new routes (Article + FAQPage on /context-engineering; Article with verified citations on /insights; CollectionPage on /resources); llms.txt updated
- [x] Switch production `deploy.yml` packaging to `node scripts/vercel-output.mjs` **at launch** (else redirects won't apply in prod), done in the launch-config PR

### Phase 4: QA
- [x] `VITE_SITE_ENV=staging npm run build`: **46 ok, 0 warn, 0 failed**; all routes have `<noscript>`; sitemap 42 URLs; RSS 7
- [x] Production-mode check: no verify badges, unverified stats hidden, one h1 per page, no runtime errors
- [x] Forms tested end to end on staging (assessment form, contact, demo request, referral): confirmed by Mohan 2026-12-03
- [ ] Full anti-slop pass by a human reviewer on staging
- [x] Responsive pass (2026-11-22): every route audited at 320/375/414/768/1024 for horizontal overflow (0 remaining), tap targets (≥40px or enlarged invisible hit areas), and iOS input zoom (form text 16px on phones). Phones get a compact header with a Book button, a full-screen booking dialog and a taller calendar.
- [ ] Lighthouse + accessibility pass; code-split routes with React.lazy (check prerender still waits for content)

## 6b. Open content items for the team (all badged on staging, hidden in production)

- ~~Founder review of the checklist PDF~~: v1.0 signed off 2026-12-03, PDF rebuilt.
- ~~Proof strip~~: all five locked for launch 2026-12-03 (20+ agents; 500+ TB and 500+ dashboards rounded down from 550+/600+; 40+ countries; "new operating company onboarded in 2 to 6 wks", relabelled to match the EMEA case study). Replace with audited totals later. ~~Partner list~~ (Databricks, Microsoft, Anthropic; AWS, Snowflake, dbt as "also delivering on"; ISO 27001 removed for now) and ~~founder credentials~~ confirmed. Client regions now read US, UK, Europe, Middle East and Singapore (site, About, llms.txt, SEO).
- ~~Founder quote~~: new quote written at Mohan's request 2026-12-03 (her draft used banned words); Keerthana may reword it. Headshot + team photos (December shoot). Should Mohan Gowda T appear in the delivery bench?
- ~~Capabilities and tools to verify~~: all capability items and the 31-tool table confirmed by Mohan 2026-12-03. Partner dots only on Azure, Databricks, Fabric and Claude.
- **Partner logos:** the strip supports a `logo` per partner (`src/content/stats.ts`, files in `public/partners/`). Waiting on the official partner badges (Microsoft partner badge from Partner Center, Databricks and Anthropic from their partner programmes); until then the names show as pills.
- ~~A Contextualize/Enable case study~~: the governed finance semantic layer (session 3) now backs both, and the Contextualize proof line. The EMEA platform keeps Contextualize as a proposed tag.
- **New case study figures** come from the delivery teams' documents (EMEA platform write-up and "Case Studies – Detailed", Nov 2026). The old EMEA page said "~100M rows a day"; the new write-up says 80M+ rows per ETL cycle, three cycles a day, and that figure is now used everywhere. Delivery leads should confirm.
- Case study headlines (capital-equipment, vc-edtech, cultural-heritage, pharma-mnc, solar-bi) now state a result taken from each study's own Impact section (2026-12-03); swap in measured figures from delivery leads later.
- ~~Learn articles~~: the one remaining figure (Cloudera/HBR 7%) now links its source and uses its exact wording (2026-12-03).
- ~~IncLever "how it runs"~~ confirmed 2026-12-03. The external interactive demo link is removed for launch: the hero asks for a live demo and the clip stays.
- ~~PipelineIQ status line and "368 raw alerts"~~ confirmed 2026-12-03.
- Careers: "Remote-first" wording vs the Bengaluru delivery base; careers email; hiring timing.
- ~~Proposed blocks in `src/content/flags.ts`~~: all five signed off 2026-12-03.
- ~~**Insights figures**~~ (`src/content/insights.ts`): re-checked against every source page 2026-12-03; 28 verified (22 with wording corrected to match the source), the undated Gartner $12.9M figure dropped. gartner.com and snowflake.com block automated checks, so those figures rest on the secondary report.
- ~~**PipelineIQ in the Solutions menu**~~: signed off 2026-12-03.
- **Client logos** (`src/content/clients.ts`, files in `public/clients/`): 12 logos. Seven from the companies' own sites (Revlon, Rotimatic, Duroflex, Cocoblu, Kanoria/KCIL, Tarasafe, Masoom); five supplied by Mohan's team on 2026-11-22 (Arenco, Global Development Initiative (GDi), VSM Software, Noble Bioresources, Examly). Supplied files were traced to single-colour SVG silhouettes; GDi's magenta 'G' keeps a knockout gap. Arenco's logo replaced the Golden Sands mark (same client, parent brand). The first VSM file was the wrong company and was replaced the same day. GDi = Global Development Initiative (confirmed by Mohan's team, 2026-11-22). Permission for all 12 confirmed by Mohan's team (2026-11-22): `verified: true`, shown in production.
- ~~**Testimonials**~~ (`src/content/testimonials.ts`): Sachin Vasanth Shenoy's quote approved 2026-12-03; the two layout placeholders were removed.

## 6c. Known technical notes

- Commit `3222345` imports page files that only arrive in later commits (doesn't build on its own); every later commit builds.
- Pages load as separate chunks (`src/routes.tsx`). The prerender snapshot records which chunks each page needs and lists them as `<link rel="modulepreload">` in that page's HTML (mark `ip-route-ready` in `src/main.tsx`). The rest prefetch in the background after load.
- Canonical domain is `https://www.inclinedplane.com` (the apex redirects there). The apex redirect is a 307 today; set it to permanent (308) in Vercel's domain settings at launch.
- Lint: remaining errors are pre-existing (`tailwind.config.ts` require, two shadcn `ui/` files).
- Vercel custom events (`assessment_open`, `assessment_submit`) are only recorded on paid plans.

## 7. Change log

| Date | Commit(s) | What |
|---|---|---|
| 2026-11-21 | `10a5f73` | Setup: assets, tracker, design notes, contributing |
| 2026-11-21 | `0254853` | Design system, booking dialog, home, capability pages |
| 2026-11-21 | `3222345` | SEO: capability routes, redirects, schema, llms.txt, OG image |
| 2026-11-21 | `3f38262` | Assessment + products |
| 2026-11-21 | `fdc0a76` | Case studies + industries |
| 2026-11-21 | `0d5369e` | About, learn, contact |
| 2026-11-21 | `0d9a5dc` | Insights, thesis, careers, referral, legal, 404 |
| 2026-11-21 | `254019f` | SEO for all new pages, CTA analytics, CLAUDE.md |
| 2026-11-21 | `cba74ef` | Legacy cleanup |
| 2026-11-22 | PR #12 | Founder CTA update: calendar-first booking, 3 questions, checklist PDF + instant download, reassurance line |
| 2026-11-22 | PR #14 | Live Calendly embed (UTM-tagged), booking → /assessment/thank-you with the three questions (conversion page) |
| 2026-11-22 | PR #15 | Mobile and responsive pass across all pages |
| 2026-11-22 | PR #16 | Client logos and placeholder testimonials; new loading screen; 'Trusted by' as its own black band |
| 2026-11-22 | PR #17 | Client logos as an edge-to-edge infinite scroll (pauses on hover, static for reduced motion) |
| 2026-11-22 | PR #18 | Five more client logos (traced to SVG; VSM corrected, Examly added), Arenco replaces Golden Sands; tracker housekeeping |
| 2026-11-22 | PR #19 | Navigation restructure: dropdowns, /context-engineering, /insights, /resources, /readiness-checklist, Solutions hub, interactive Learn, flow check |
| 2026-11-22 | PR #20 | Case studies: EMEA platform rewritten, governed finance semantic layer (IncLever) and lead time report added; new featured pair as wide panels |
| 2026-11-22 | PR #21 | Product pages: PipelineIQ and IncLever rebuilt as stories with interactive chapters; PipelineIQ demo clip on product and Solutions pages |
| 2026-11-23 | PR #22 | Merge `main` into `revamp`: keeps PR #10's `ubuntu-24.04` pin in `deploy.yml`, so the launch PR doesn't undo it |
| 2026-12-03 | content/launch-verification | Launch verification: 28 insights figures re-checked and verified (22 reworded to match sources, 1 dropped); partners set to Databricks, Microsoft, Anthropic (ISO and Snowflake Partner removed); founder quote, credentials, Sachin's testimonial and 40+ countries approved; placeholder testimonials removed. |
| 2026-12-03 | content/launch-verification | Go-live pass: homepage numbers locked, IncLever and PipelineIQ claims confirmed, IncLever external demo link removed, checklist v1.0 + PDF rebuilt, five case study headlines restated from their Impact sections, Learn citation linked, flags signed off, client regions extended. Only capability items and the tools table remain unverified; the About delivery bench stays a staging-only placeholder. |
| 2026-12-03 | content/launch-verification | Home: PipelineIQ card under the IncLever card ("the trust layer"), with its portal clip and a link to the interactive sandbox, the one live demo for launch. Gated by `flags.pipelineIQ`. |
| 2026-12-03 | content/launch-verification | Capability items and tools table confirmed: no unverified content left (the About delivery bench stays a staging-only placeholder). Partner strip ready for logo files. |
| 2026-12-03 | content/launch-verification | Footer: "Ask AI about us" links (ChatGPT, Claude, Perplexity, Google AI Mode) that open each assistant with a prompt about InclinedPlane; prompt in `site.aiSummary` (`src/content/site.ts`), marks from Simple Icons (CC0). |
| 2026-12-03 | content/launch-verification | New case study `gov-ai-pilots-to-product` (government AI pilots to one product; Build, Contextualize, Enable) from the delivery team's technical and website write-ups, anonymised like the website version. Featured second on home and /case-studies; the governed finance case study steps out of the featured pair (order 2.2). llms.txt updated (17 case studies). |
| 2026-12-03 | content/launch-verification | EMEA multi-ERP case study (`erp-unification`) rewritten with technical depth: JD Edwards 8.11/9.0/9.2 differences, inferred keys, watermarks, lifecycle phases, inter-company rules (new "Under the hood" section), town-hall recognition, and a "What's next" section (supplier and product data; Asia and the Americas). Headline moves from "20 → 1 dashboards" to "Eight ERPs, fifteen countries, one sales model" (8 distinct ERP types across 15 operating companies, one per country, more continents to come; Mohan, 2026-12-03); tagged Build + Contextualize. Home hero "Recent results" now shows the EMEA and government AI case studies. Section id type widened for the two new sections. |
| 2026-12-03 | content/launch-verification | EMEA case study facts confirmed by Mohan: town-hall recognition stays; 4 refreshes a day in production, 1 a day in dev/test/pre-prod; JD Edwards details stay; 15 is the total on the platform (old "10 to 15 invisible" line removed); Asia, the Americas and supplier, product and other domains planned for 2027. |
| 2026-12-03 | content/launch-verification | Imagery: greyscale Unsplash photos for the five industries (on /industries and the home industries cards, colour on hover) and brand-made `CaseVisual` art on case study cards and a banner on each case study page. Departure from the brief's "no stock photos" approved by Mohan. |
| 2026-12-03 | content/launch-verification | Case study photos: one greyscale Unsplash photo per case study (17, `src/content/caseStudyImages.ts`, files in `public/case-studies/`), on cards (colour on hover) and as the banner on each case study page; `CaseImage` falls back to the brand visual when a study has no photo. Each checked for people, logos, readable text and recognisable places. Licence taken from Unsplash's "Free Photo" label (Unsplash+ excluded); spot-check a few source pages in a browser before launch. |
| 2026-12-03 | feat/seo-og-performance | SEO/AEO: canonical, sitemap, schema and llms.txt on the www domain; short `<title>`s (`seoTitle` in `caseStudyMeta.ts`); a 1200×630 social card per page, built at prerender (`scripts/og-images.mjs`, `dist/og/`) with og:image size/alt tags; page images in JSON-LD; `SEOHead` reads the build-time values (`virtual:seo-routes`) so it no longer overwrites them in the browser. |
| 2026-12-03 | feat/seo-og-performance | Case study rows (/case-studies, Industries) show the case photo as a thumbnail. Old case study images (18 files in `src/assets`) and the external case video link removed. |
| 2026-12-03 | feat/seo-og-performance | Phone speed: pages load as separate chunks, with each page's chunks preloaded from its HTML; demo posters as WebP and only loaded near the viewport; client logos and the founder photo resized. Lighthouse mobile (median of 3, local brotli server): home 75 → 86 (1.4 MB → 0.94 MB), EMEA case study 88 → 91, Industries 92 → 94, IncLever 83 → 90. No horizontal overflow on any page at 360 or 390 px. |
| 2026-12-03 | chore/launch-deploy-config | Launch: production `deploy.yml` packages with `scripts/vercel-output.mjs` (no `--noindex`), so vercel.json redirects and headers reach production. |
| 2026-12-07 | docs/website-context (#39) | External review fixes: the IncLever page shows its proof (the governed finance case study) in the hero, not only in chapter 07; the homepage PipelineIQ card carries the MVP status and roadmap caveat; `docs/WEBSITE_CONTEXT.md` added. Anthropic partnership confirmed by Mohan (kept). The "45-minute AI Data Readiness Assessment" wording was in the hidden page summaries served to AI crawlers and non-JS readers (`scripts/seo-config.mjs`: home and /capabilities) and in the public repo (README, DESIGN_NOTES, a code comment). The visible site and Calendly already said the free 30-minute Review. All fixed. |
