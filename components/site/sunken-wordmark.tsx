"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * The footer wordmark, half under water. Above the waterline the letters are crisp; below it they
 * waver through an SVG turbulence filter and tint with the sea, and a thin surface line rolls
 * across. The filter animates with SMIL, which this component pauses while it is off-screen and
 * never starts for reduced-motion users.
 */
export function SunkenWordmark({ text, className }: { text: string; className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, "");

  useEffect(() => {
    const svg = svgRef.current;
    const wrap = wrapRef.current;
    if (!svg || !wrap) return;
    svg.pauseAnimations();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) svg.unpauseAnimations();
      else svg.pauseAnimations();
      wrap.dataset.visible = entry.isIntersecting ? "true" : "false";
    });
    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} aria-hidden className={cn("sunken relative select-none", className)} data-visible="false">
      <svg ref={svgRef} className="absolute size-0" focusable="false">
        <filter id={`sunk-${id}`} x="-5%" y="-20%" width="110%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.035" numOctaves="1" seed="4" result="noise">
            <animate attributeName="baseFrequency" dur="9s" values="0.006 0.035;0.008 0.045;0.006 0.035" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      {/* above the waterline */}
      <span className="sunken-above block">{text}</span>
      {/* below it: same letters, wavering and tinted */}
      <span className="sunken-below absolute inset-0 block" style={{ filter: `url(#sunk-${id})` }}>
        {text}
      </span>
      {/* the surface */}
      <span className="sunken-line pointer-events-none absolute inset-x-0" />
    </div>
  );
}
