"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type SwellChartProps = {
  /** The values, left to right. */
  data: number[];
  /** Line and water color. Default "#5ef0c8" */
  color?: string;
  /** Chart height in px. Default 160 */
  height?: number;
  /** Accessible description, e.g. "Weekly signups". Default "Chart" */
  label?: string;
  /** Formats values in the hover readout. Default plain numbers */
  format?: (value: number) => string;
  className?: string;
};

const W = 600; // viewBox width; the svg scales to its container

/** Smooth path through points (Catmull-Rom turned into cubic Béziers). */
function smooth(pts: [number, number][]) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/**
 * An area chart that fills like a tide when it scrolls into view: water rises under the curve with
 * a rolling surface, then the line draws across. Hover or touch to read values. An accessible
 * image with the values in its label; static for reduced-motion users.
 */
export function SwellChart({ data, color = "#5ef0c8", height = 160, label = "Chart", format = (v) => v.toLocaleString(), className }: SwellChartProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const waterRef = useRef<SVGPathElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  const { pts, line, area } = useMemo(() => {
    const vals = data.length > 1 ? data : [data[0] ?? 0, data[0] ?? 0];
    const max = Math.max(...vals);
    const min = Math.min(0, ...vals);
    const pad = 12;
    const pts = vals.map((v, i): [number, number] => [(i / (vals.length - 1)) * W, pad + (1 - (v - min) / (max - min || 1)) * (height - pad * 2)]);
    const line = smooth(pts);
    return { pts, line, area: `${line} L${W} ${height} L0 ${height}Z` };
  }, [data, height]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const water = waterRef.current;
    const stroke = lineRef.current;
    if (!wrap || !water || !stroke) return;
    const len = stroke.getTotalLength();
    const surface = (level: number, phase: number) => {
      // water mask: everything below a wavy surface at `level` (0 = empty, 1 = full)
      const y = height * (1 - level) - 6;
      let d = `M0 ${height} L0 ${y.toFixed(1)}`;
      for (let x = 0; x <= W; x += 20) d += ` L${x} ${(y + Math.sin(x / 45 + phase) * 6 * (1 - level * 0.7)).toFixed(1)}`;
      return `${d} L${W} ${height}Z`;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      water.setAttribute("d", `M0 0H${W}V${height}H0Z`);
      return;
    }
    stroke.style.strokeDasharray = `${len}`;
    stroke.style.strokeDashoffset = `${len}`;
    water.setAttribute("d", surface(0, 0));
    let raf = 0;
    let start = 0;
    const run = (now: number) => {
      start ||= now;
      const k = Math.min(1, (now - start) / 1800);
      const e = 1 - Math.pow(1 - k, 3);
      water.setAttribute("d", surface(e * 1.08, now / 380));
      stroke.style.strokeDashoffset = `${len * (1 - Math.max(0, (k - 0.35) / 0.65))}`;
      if (k < 1) raf = requestAnimationFrame(run);
      else water.setAttribute("d", `M0 0H${W}V${height}H0Z`);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        raf = requestAnimationFrame(run);
      },
      { threshold: 0.4 },
    );
    io.observe(wrap);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [line, height]);

  const onMove = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    setHover(Math.round(((e.clientX - r.left) / r.width) * (pts.length - 1)));
  };
  const p = hover !== null ? pts[Math.max(0, Math.min(pts.length - 1, hover))] : null;

  return (
    <div ref={wrapRef} className={cn("relative w-full", className)} onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="none" role="img" aria-label={`${label}: ${data.map(format).join(", ")}`} className="block w-full overflow-visible" style={{ height }}>
        <defs>
          <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.45" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
          <clipPath id={`c${id}`}>
            <path ref={waterRef} d={`M0 0H${W}V${height}H0Z`} />
          </clipPath>
        </defs>
        <path d={area} fill={`url(#g${id})`} clipPath={`url(#c${id})`} />
        <path ref={lineRef} d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        {p && <line x1={p[0]} x2={p[0]} y1="0" y2={height} stroke="currentColor" strokeOpacity="0.15" vectorEffect="non-scaling-stroke" />}
      </svg>
      {p && hover !== null && (
        <>
          <span className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4" style={{ left: `${(p[0] / W) * 100}%`, top: p[1], background: color, ["--tw-ring-color" as string]: `color-mix(in oklch, ${color} 25%, transparent)` }} />
          <span className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-md bg-popover px-2 py-1 font-mono text-xs text-popover-foreground shadow-md" style={{ left: `${(p[0] / W) * 100}%`, top: p[1] - 10 }}>
            {format(data[Math.max(0, Math.min(data.length - 1, hover))])}
          </span>
        </>
      )}
    </div>
  );
}
