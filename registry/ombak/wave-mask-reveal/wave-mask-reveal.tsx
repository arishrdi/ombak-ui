"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type WaveMaskRevealProps = {
  /** The image or section to reveal. */
  children?: ReactNode;
  /** The edge the water rises from. Default "bottom" */
  from?: "bottom" | "top";
  /** "view" reveals once when it scrolls in; "scroll" ties the reveal to scroll position. Default "view" */
  trigger?: "view" | "scroll";
  /** Height of the wavy edge in px. Default 22 */
  amplitude?: number;
  /** Crests across the edge. Default 2 */
  waves?: number;
  /** Seconds for the "view" reveal. Default 1.4 */
  duration?: number;
  className?: string;
};

/**
 * Reveals its content behind a rising wave instead of a straight wipe: the edge rolls as it climbs
 * until the whole thing is uncovered. Plays once on view or follows the scroll. Content is
 * visible straight away for reduced-motion users and without JavaScript.
 */
export function WaveMaskReveal({ children, from = "bottom", trigger = "view", amplitude = 22, waves = 2, duration = 1.4, className }: WaveMaskRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let phase = 0;
    let progress = 0;
    let visible = false;
    let start = 0;
    let done = false;

    const draw = (p: number) => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      // at p = 1 the troughs clear the far edge too
      const level = (1 - p) * (h + amplitude * 2) - amplitude;
      const pts: string[] = [];
      for (let i = 0; i <= 24; i++) {
        const x = (i / 24) * w;
        const y = level + Math.sin((i / 24) * Math.PI * 2 * waves + phase) * amplitude * (0.4 + 0.6 * (1 - p));
        pts.push(`${x.toFixed(1)}px ${(from === "bottom" ? y : h - y).toFixed(1)}px`);
      }
      const edge = from === "bottom" ? `0 ${h}px, ${w}px ${h}px` : `0 0, ${w}px 0`;
      el.style.clipPath = from === "bottom" ? `polygon(${pts.join(", ")}, ${edge.split(", ").reverse().join(", ")})` : `polygon(${edge}, ${pts.reverse().join(", ")})`;
    };
    const frame = (now: number) => {
      phase += 0.05;
      if (trigger === "view") {
        start ||= now;
        const k = Math.min(1, (now - start) / (duration * 1000));
        progress = 1 - Math.pow(1 - k, 3);
        if (k >= 1) done = true;
      } else {
        const r = el.getBoundingClientRect();
        progress = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.6 + r.height * 0.4)));
      }
      if (done) {
        el.style.clipPath = "";
        raf = 0;
        return;
      }
      draw(progress);
      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    draw(0);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !done) raf = requestAnimationFrame(frame);
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.style.clipPath = "";
    };
  }, [from, trigger, amplitude, waves, duration]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      {children}
    </div>
  );
}
