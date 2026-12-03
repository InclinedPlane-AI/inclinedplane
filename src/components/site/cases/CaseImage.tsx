/**
 * Case study image: the photo from caseStudyImages when there is one, else
 * the brand-made CaseVisual. Fills its box; the parent sets the aspect ratio.
 */
import type { StepId } from "@/content/capabilities";
import { caseImageProps } from "@/content/caseStudyImages";
import { cn } from "@/lib/utils";
import { CaseVisual } from "./CaseVisual";

export function CaseImage({
  id,
  steps,
  sizes,
  hover = false,
  eager = false,
}: {
  id: string;
  steps: StepId[];
  sizes: string;
  /** Zoom slightly (and bring back colour) when the parent `group` is hovered. */
  hover?: boolean;
  eager?: boolean;
}) {
  const photo = caseImageProps(id);
  const motion = hover && "transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.03]";
  if (!photo) return <CaseVisual id={id} steps={steps} className={cn(motion)} />;
  return (
    <img
      {...photo}
      sizes={sizes}
      width={1600}
      height={900}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={cn("block h-full w-full object-cover grayscale contrast-[1.05]", motion, hover && "group-hover:grayscale-0")}
    />
  );
}
