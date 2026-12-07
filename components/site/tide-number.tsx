"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A big number that fills with water: an outlined numeral whose inside floods from the bottom up
 * when it scrolls into view, with the surface rolling across it. The rise is a CSS transition on a
 * registered --level property and the roll a mask animation, so JS only flips one attribute.
 * Reduced motion shows it already full and still.
 */
export function TideNumber({ value, level = 0.76, className }: { value: string; level?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.visible = entry.isIntersecting ? "true" : "false";
        if (entry.isIntersecting) el.dataset.filled = "true";
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={cn("tide-number relative inline-block", className)}
      style={{ "--full": level } as React.CSSProperties}
    >
      <span className="tide-outline">{value}</span>
      <span aria-hidden className="tide-fill absolute inset-0">
        {value}
      </span>
    </span>
  );
}
