/**
 * Brand-made visual for a case study (Mohan, 2026-12-03: case studies get
 * abstract brand visuals, never stock photos, so nothing reads as the
 * anonymised client's own site).
 *
 * The brand's slanted-tile pattern on near-black, with a four-tile incline in
 * the middle: one tile per capability (Build, Contextualize, Enable, Activate,
 * bottom to top), lit orange when the case study shows that capability. The
 * grid phase and ramp position vary per case study, so every visual differs
 * but all of them read as one set. Pure SVG: no image files, crisp at any size.
 *
 * The SVG uses `slice`, so it fills any box (cards at 16:7, page banners
 * wider); the incline stays inside the central area that every crop keeps.
 */
import { useMemo } from "react";
import type { StepId } from "@/content/capabilities";
import { cn } from "@/lib/utils";

const ORDER: StepId[] = ["build", "contextualize", "enable", "activate"];
const W = 1600;
const H = 520;
const TW = 150; // tile width (top edge)
const TH = 76; // tile height; the slant is 45°, so it also offsets the top edge
const GX = 30;
const GY = 26;
const PX = TW + GX;
const PY = TH + GY;

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

function tile(x: number, y: number) {
  return `${x},${y + TH} ${x + TH},${y} ${x + TH + TW},${y} ${x + TW},${y + TH}`;
}

export function CaseVisual({ id, steps, className }: { id: string; steps: StepId[]; className?: string }) {
  const { base, ramp, glow } = useMemo(() => {
    const h = hash(id);
    const rows = Math.ceil(H / PY) + 1;
    // Ramp: the bottom tile sits on row r0; each step goes one row up along the
    // 45° channel, so it moves PY right and PY up.
    const r0 = rows - 2;
    const top = r0 - 3;
    const y0 = (H - (r0 - top) * PY - TH) / 2; // centre the ramp vertically
    // Ramp centre between 650 and 950 so 16:9 crops on phones still show it.
    const cx = 650 + (h % 301);
    const rampX0 = cx - (3 * PY + TH + TW) / 2; // x of the bottom tile
    // Grid phase so the ramp tiles fall exactly on grid cells.
    const phase = (((rampX0 + r0 * PY) % PX) + PX) % PX;
    const lit = new Set(steps);
    const base: string[] = [];
    const ramp: { pts: string; on: boolean }[] = [];
    for (let r = 0; r <= rows; r++) {
      const y = y0 + (r - top) * PY;
      const shift = phase - r * PY;
      const cmin = Math.floor((-TH - TW - shift) / PX);
      const cmax = Math.ceil((W - shift) / PX);
      for (let c = cmin; c <= cmax; c++) {
        const x = shift + c * PX;
        const step = r0 - r;
        const isRamp = step >= 0 && step <= 3 && Math.abs(x - (rampX0 + step * PY)) < 1;
        if (isRamp) ramp[step] = { pts: tile(x, y), on: lit.has(ORDER[step]) };
        else base.push(tile(x, y));
      }
    }
    return { base, ramp, glow: { x: cx, y: H / 2 } };
  }, [id, steps]);

  const gid = `cv-${hash(id).toString(36)}`;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={cn("block h-full w-full bg-[#141414]", className)}
    >
      <defs>
        <radialGradient id={`${gid}-glow`} cx={glow.x} cy={glow.y} r={620} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f47920" stopOpacity="0.22" />
          <stop offset="0.55" stopColor="#f47920" stopOpacity="0.04" />
          <stop offset="1" stopColor="#f47920" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${gid}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <g fill="#222" stroke="#222" strokeWidth={6} strokeLinejoin="round">
        {base.map((p, i) => (
          <polygon key={i} points={p} />
        ))}
      </g>
      <rect width={W} height={H} fill={`url(#${gid}-glow)`} />
      <g strokeWidth={6} strokeLinejoin="round">
        {ramp.map((t, i) =>
          t ? <polygon key={i} points={t.pts} fill={t.on ? "#f47920" : "#3a3a3a"} stroke={t.on ? "#f47920" : "#3a3a3a"} /> : null,
        )}
      </g>
      <rect width={W} height={H} fill={`url(#${gid}-shade)`} />
    </svg>
  );
}
