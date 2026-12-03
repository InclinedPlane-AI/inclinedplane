/**
 * Content blocks (brief §3.3). All five signed off for launch (Mohan,
 * 2026-12-03). Turn a block off here and every page that uses it drops it.
 * Listed in DESIGN_NOTES.md §4.
 */
export const flags = {
  /** "Copilot, Genie, Claude or ChatGPT: we make the agent you choose work on your data." + Agent fit block */
  agentNeutrality: true,
  /** Free 30-minute AI Data Readiness Review + paid fixed-scope assessment */
  twoTierAssessment: true,
  /** "Keep it ready" managed readiness operations after go-live */
  runService: true,
  /** PipelineIQ shown alongside IncLever as the trust layer, incl. the Solutions menu (signed off 2026-12-03) */
  pipelineIQ: true,
  /** Manufacturing and distribution first on Industries */
  leadVertical: true,
} as const;
