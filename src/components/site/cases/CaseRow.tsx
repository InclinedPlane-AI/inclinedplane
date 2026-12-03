/**
 * Compact case study row: thumbnail (photo or brand visual), industry,
 * outcome-led title, step tags, one headline result. Used by the
 * /case-studies list and the Industries page.
 * The whole row is one link (stretched); tags inside stay plain text.
 */
import { Link } from "react-router-dom";
import { capabilityById, type StepId } from "@/content/capabilities";
import { SHOW_UNVERIFIED } from "@/content/verify";
import { StepTag } from "../primitives";
import { cn } from "@/lib/utils";
import type { CaseEntry } from "./caseData";
import { CaseImage } from "./CaseImage";

export function CaseRow({
  entry,
  hidden = false,
  dense = false,
}: {
  entry: CaseEntry;
  hidden?: boolean;
  dense?: boolean;
}) {
  const { cs, meta } = entry;
  return (
    <li
      hidden={hidden}
      className={cn(
        "group relative grid items-start gap-x-5 gap-y-3 border-b border-ip-rule-strong md:items-center",
        dense
          ? "grid-cols-[72px_1fr] py-5 md:grid-cols-[96px_minmax(0,1fr)_minmax(0,170px)] md:gap-x-6"
          : "grid-cols-[88px_1fr] py-6 md:grid-cols-[168px_1fr_auto_150px] md:gap-x-8",
        hidden && "hidden",
      )}
    >
      <div
        className={cn(
          "row-span-3 overflow-hidden rounded-md md:row-span-1",
          dense ? "aspect-square md:aspect-[4/3]" : "aspect-square md:aspect-[16/10]",
        )}
      >
        <CaseImage id={entry.id} steps={meta.steps} sizes={dense ? "96px" : "(min-width: 768px) 168px, 88px"} hover />
      </div>
      <div>
        <span className="ip-label-sm mb-1.5 block">
          {cs.industry}
          {meta.region ? `, ${meta.region}` : ""}
        </span>
        <h3
          className={cn(
            "m-0 font-semibold leading-[1.3] tracking-[-0.005em]",
            dense ? "text-[17px]" : "text-[19px]",
          )}
        >
          <Link
            to={`/case-studies/${entry.id}`}
            className="no-underline after:absolute after:inset-0 after:content-[''] group-hover:underline underline-offset-4 decoration-1"
          >
            {meta.title}
          </Link>
        </h3>
      </div>
      <div className={cn("col-start-2 flex flex-wrap gap-1.5 md:col-start-auto", !dense && "md:justify-end", dense && "md:col-start-2")}>
        {meta.steps.map((s) => (
          <StepTag key={s} step={s} />
        ))}
        {SHOW_UNVERIFIED &&
          meta.proposedSteps?.map((s) => <StepTag key={s} step={s} proposed />)}
      </div>
      <div
        className={cn(
          "col-start-2 flex items-baseline gap-2 md:col-start-auto md:flex-col md:items-end md:gap-0.5",
          dense && "md:col-start-3 md:row-start-1 md:row-span-2 md:self-center",
        )}
      >
        <span className="whitespace-nowrap text-[22px] font-semibold leading-none tracking-[-0.01em] tabular-nums">
          {meta.headline.value}
        </span>
        <span className="text-[13px] leading-[1.35] text-ip-muted md:text-right">
          {meta.headline.label}
        </span>
      </div>
    </li>
  );
}

/** A step tag that links to its capability page. */
export function StepLink({
  step,
  proposed = false,
}: {
  step: StepId;
  proposed?: boolean;
}) {
  const cap = capabilityById[step];
  return (
    <Link
      to={cap.path}
      className="ip-hit relative z-10 rounded no-underline transition-opacity hover:opacity-80"
      title={`${cap.step}: ${cap.name}`}
    >
      <StepTag step={step} proposed={proposed} />
    </Link>
  );
}
