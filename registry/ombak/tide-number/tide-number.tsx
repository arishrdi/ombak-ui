"use client";

import { useEffect, useRef, type ElementType } from "react";
import { cn } from "@/lib/utils";

export type TideNumberProps = {
  /** The number (or short text) to fill. */
  value: string;
  /** How full it gets, 0 to 1. Default 0.78 */
  level?: number;
  /** Water color at the surface. Default "#5ef0c8" */
  color?: string;
  /** Water color at the bottom. Default "#0e7fbf" */
  deep?: string;
  /** Seconds for the water to rise. Default 2.6 */
  duration?: number;
  /** HTML tag. Default "span" */
  as?: ElementType;
  className?: string;
};

const WAVE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 200' preserveAspectRatio='none'%3E%3Cpath d='M0 8 Q25 0 50 8 T100 8 V200 H0Z'/%3E%3C/svg%3E\")";

/**
 * An outlined number that floods with water when it scrolls into view, its surface rolling
 * across the glyphs. Size it with font-size: the wave scales with the text. Pauses off-screen;
 * reduced-motion users see it already full and still.
 */
export function TideNumber({ value, level = 0.78, color = "#5ef0c8", deep = "#0e7fbf", duration = 2.6, as: Tag = "span", className }: TideNumberProps) {
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fill = fillRef.current;
    if (!fill) return;
    const set = (lv: number, flow: number) => {
      const pos = `${(flow * 0.55).toFixed(3)}em ${(1 - lv).toFixed(3)}em`;
      fill.style.maskPosition = pos;
      fill.style.webkitMaskPosition = pos;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      set(level, 0);
      return;
    }
    set(0, 0);
    let raf = 0;
    let start = 0;
    let visible = false;
    const loop = (now: number) => {
      start ||= now;
      const k = Math.min(1, (now - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - k, 4);
      set(level * eased, (now / 2200) % 1);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(loop);
      },
      { threshold: 0.35 },
    );
    io.observe(fill);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [level, duration]);

  return (
    <Tag className={cn("relative inline-block leading-none", className)} style={{ paddingInlineEnd: "0.08em" }}>
      <span style={{ color: "transparent", WebkitTextStroke: "1.5px color-mix(in oklch, currentColor 25%, transparent)" }}>{value}</span>
      <span
        ref={fillRef}
        aria-hidden
        className="absolute inset-0"
        style={{
          paddingInlineEnd: "0.08em",
          color: "transparent",
          background: `linear-gradient(to bottom, ${color}, ${deep})`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          maskImage: WAVE,
          WebkitMaskImage: WAVE,
          maskRepeat: "repeat-x",
          WebkitMaskRepeat: "repeat-x",
          maskSize: "0.55em 2em",
          WebkitMaskSize: "0.55em 2em",
          maskPosition: `0 ${1 - level}em`,
          WebkitMaskPosition: `0 ${1 - level}em`,
        }}
      >
        {value}
      </span>
    </Tag>
  );
}
