"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type WaveProgressProps = {
  /** Water color. Default "#5ef0c8" */
  color?: string;
  /** Bar height in px. Default 8 */
  height?: number;
  /** Pin to the top or bottom of the window. Default "top" */
  position?: "top" | "bottom";
  /** Pin to the window (true) or sit in the normal flow (false). Default true */
  fixed?: boolean;
  /** Accessible name. Default "Reading progress" */
  label?: string;
  className?: string;
};

/**
 * Reading progress as a strip of water: it fills as the page scrolls, its surface rolls in a
 * small wave and its leading edge glows. Exposes role="progressbar". The wave holds still for
 * reduced-motion users; the fill still tracks the scroll.
 */
export function WaveProgress({ color = "#5ef0c8", height = 8, position = "top", fixed = true, label = "Reading progress", className }: WaveProgressProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    const fill = fillRef.current;
    if (!bar || !fill) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let shown = -1;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      fill.style.width = `${(p * 100).toFixed(2)}%`;
      const pct = Math.round(p * 100);
      if (pct !== shown) bar.setAttribute("aria-valuenow", String((shown = pct)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (!reduced) fill.style.animationPlayState = "running";
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const wave = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'%3E%3Cpath d='M0 5 Q10 0 20 5 T40 5 V20 H0Z'/%3E%3C/svg%3E")`;
  return (
    <div
      ref={barRef}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      className={cn(fixed ? "fixed inset-x-0 z-50" : "relative w-full", "pointer-events-none", className)}
      style={{ height, [position]: fixed ? 0 : undefined }}
    >
      <style>{`@keyframes ombak-wave-progress{to{mask-position:40px 0;-webkit-mask-position:40px 0}}`}</style>
      <div
        ref={fillRef}
        className="absolute inset-y-0 left-0"
        style={{
          width: 0,
          background: color,
          boxShadow: `4px 0 14px ${color}`,
          borderRadius: `0 ${height}px ${height}px 0`,
          maskImage: wave,
          WebkitMaskImage: wave,
          maskSize: `40px ${height}px`,
          WebkitMaskSize: `40px ${height}px`,
          maskRepeat: "repeat-x",
          WebkitMaskRepeat: "repeat-x",
          transform: position === "bottom" ? undefined : "scaleY(-1)",
          animation: "ombak-wave-progress 1.6s linear infinite",
          animationPlayState: "paused",
        }}
      />
    </div>
  );
}
