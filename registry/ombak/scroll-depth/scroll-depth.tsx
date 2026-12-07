"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ScrollDepthProps = {
  /** The sections that sit in the water. */
  children?: ReactNode;
  /** Water colors from the surface down, as hex. Default ["#0b4a5e", "#0b2240", "#040812"] */
  colors?: string[];
  /** Depth at the bottom of the section. Default 1000 */
  maxDepth?: number;
  /** Unit shown after depths. Default "m" */
  unit?: string;
  /** Show a depth gauge on the right edge. Default true */
  gauge?: boolean;
  className?: string;
};

type RGB = [number, number, number];
const toRgb = (hex: string): RGB => {
  const v = hex.replace("#", "");
  const n = parseInt(v.length === 3 ? v.split("").map((c) => c + c).join("") : v, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (stops: RGB[], t: number) => {
  const x = Math.min(stops.length - 1, Math.max(0, t * (stops.length - 1)));
  const i = Math.min(stops.length - 2, Math.floor(x));
  const k = x - i;
  const [a, b] = [stops[i], stops[i + 1] ?? stops[i]];
  return `rgb(${a.map((c, j) => Math.round(c + (b[j] - c) * k)).join(",")})`;
};

/**
 * A dive: the water behind the section darkens from the surface to the abyss as you scroll
 * through it, with an optional depth gauge pinned to the right edge of the window while the
 * section fills the screen. Any element inside with `data-depth-mark` gets its own
 * depth written into its `[data-depth-value]` child, so section labels can read "120 m".
 * Depth is measured at the middle of the screen; only a background color and a few text nodes
 * change while scrolling.
 */
export function ScrollDepth({
  children,
  colors = ["#0b4a5e", "#0b2240", "#040812"],
  maxDepth = 1000,
  unit = "m",
  gauge = true,
  className,
}: ScrollDepthProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const seaRef = useRef<HTMLDivElement>(null);
  const gaugeRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const sea = seaRef.current;
    if (!wrap || !sea) return;
    const stops = colors.map(toRgb);
    let top = 0;
    let span = 1;
    let raf = 0;
    let active = false;

    const depthAt = (y: number) => Math.min(1, Math.max(0, (y - top) / span));
    const metres = (d: number) => Math.round((d * maxDepth) / 5) * 5;

    const update = () => {
      raf = 0;
      const d = depthAt(window.scrollY + window.innerHeight / 2);
      sea.style.background = mix(stops, d);
      if (gaugeRef.current) gaugeRef.current.style.setProperty("--d", d.toFixed(4));
      if (valueRef.current) valueRef.current.textContent = String(metres(d));
    };
    const measure = () => {
      const r = wrap.getBoundingClientRect();
      top = r.top + window.scrollY;
      span = Math.max(1, r.height);
      wrap.querySelectorAll<HTMLElement>("[data-depth-mark]").forEach((el) => {
        const out = el.querySelector("[data-depth-value]") ?? el;
        out.textContent = String(metres(depthAt(el.getBoundingClientRect().top + window.scrollY)));
      });
      update();
    };
    const onScroll = () => {
      if (active && !raf) raf = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    // the gauge shows while the section fills at least half the screen
    const io = new IntersectionObserver(
      ([e]) => {
        active = e.isIntersecting;
        if (gaugeRef.current) gaugeRef.current.style.opacity = e.intersectionRect.height > window.innerHeight * 0.5 ? "1" : "0";
        if (active) onScroll();
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    );
    io.observe(wrap);
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [colors, maxDepth]);

  return (
    <div ref={wrapRef} className={cn("relative isolate", className)}>
      {/* the water: one color for the whole section at a time, so it can simply cover it */}
      <div ref={seaRef} aria-hidden className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]" style={{ background: colors[0] }} />
      {gauge && (
        <div
          ref={gaugeRef}
          aria-hidden
          className="pointer-events-none fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase opacity-0 transition-opacity duration-500 sm:flex"
        >
          <span>Depth</span>
          <span className="relative h-40 w-px bg-white/15">
            <span className="absolute inset-x-0 top-0 bg-gradient-to-b from-cyan-300/70 to-cyan-300/10" style={{ height: "calc(var(--d, 0) * 100%)" }} />
            <span className="absolute -left-[3px] size-[7px] rounded-full bg-cyan-300 shadow-[0_0_12px_#67e8f9]" style={{ top: "calc(var(--d, 0) * 100% - 3px)" }} />
          </span>
          <span className="text-white tabular-nums">
            <span ref={valueRef}>0</span> {unit}
          </span>
        </div>
      )}
      {children}
    </div>
  );
}
