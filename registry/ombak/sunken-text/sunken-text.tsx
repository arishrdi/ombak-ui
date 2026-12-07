"use client";

import { useEffect, useId, useRef, type ElementType } from "react";
import { cn } from "@/lib/utils";

export type SunkenTextProps = {
  /** The text, half under water. */
  text: string;
  /** Where the waterline sits, 0 (top) to 1 (bottom). Default 0.55 */
  waterline?: number;
  /** Color of the letters under water. Default "#5ef0c8" */
  tint?: string;
  /** How much the letters waver under water, in px. Default 12 */
  distortion?: number;
  /** Draw a rolling line on the surface. Default true */
  surface?: boolean;
  /** HTML tag. Default "p" */
  as?: ElementType;
  className?: string;
};

/**
 * Text floating half under water: crisp above the waterline, wavering and tinted below it, with a
 * thin surface line rolling across. Great as a big footer wordmark. The waver is an SVG
 * turbulence filter, paused while off-screen and never started for reduced-motion users.
 */
export function SunkenText({ text, waterline = 0.55, tint = "#5ef0c8", distortion = 12, surface = true, as: Tag = "p", className }: SunkenTextProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapRef = useRef<HTMLElement>(null);
  const id = `sunk${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const line = `${(waterline * 100).toFixed(1)}%`;
  const stroke = encodeURIComponent(tint);

  useEffect(() => {
    const svg = svgRef.current;
    const wrap = wrapRef.current;
    if (!svg || !wrap) return;
    svg.pauseAnimations();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) svg.unpauseAnimations();
      else svg.pauseAnimations();
      wrap.style.setProperty("--roll", e.isIntersecting ? "running" : "paused");
    });
    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={wrapRef} className={cn("relative select-none", className)} style={{ "--roll": "paused" } as React.CSSProperties}>
      <svg ref={svgRef} aria-hidden className="absolute size-0" focusable="false">
        <filter id={id} x="-5%" y="-20%" width="110%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.035" numOctaves="1" seed="4" result="noise">
            <animate attributeName="baseFrequency" dur="9s" values="0.006 0.035;0.008 0.045;0.006 0.035" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={distortion} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <style>{`@keyframes ombak-sunk-roll{to{background-position-x:120px}}`}</style>
      <span className="block" style={{ clipPath: `inset(0 0 calc(100% - ${line}) 0)` }}>
        {text}
      </span>
      <span aria-hidden className="absolute inset-0 block" style={{ color: tint, opacity: 0.5, filter: `url(#${id})`, clipPath: `inset(${line} 0 0 0)` }}>
        {text}
      </span>
      {surface && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 h-3 motion-reduce:!animate-none"
          style={{
            top: `calc(${line} - 6px)`,
            background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 12'%3E%3Cpath d='M0 6 Q30 0 60 6 T120 6' fill='none' stroke='${stroke}' stroke-opacity='.6' stroke-width='1.2'/%3E%3C/svg%3E") repeat-x 0 0 / 120px 12px`,
            maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
            animation: "ombak-sunk-roll 6s linear infinite",
            animationPlayState: "var(--roll)",
          }}
        />
      )}
    </Tag>
  );
}
