"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type TideTimelineProps = {
  /** The entries, top to bottom. */
  items: { title: string; description?: string; date?: string }[];
  /** Water color. Default "#5ef0c8" */
  color?: string;
  className?: string;
};

/**
 * A vertical timeline whose line fills with water as you scroll, a little wave riding on top.
 * Each entry's marker lights up as the tide reaches it. An ordered list underneath; the wave holds
 * still for reduced-motion users while the fill still follows the scroll.
 */
export function TideTimeline({ items, color = "#5ef0c8", className }: TideTimelineProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const fill = fillRef.current;
    if (!list || !fill) return;
    const marks = Array.from(list.querySelectorAll<HTMLElement>("[data-tide-mark]"));
    let raf = 0;
    let active = false;
    const update = () => {
      raf = 0;
      const r = list.getBoundingClientRect();
      // the tide line is 60% down the screen
      const reach = Math.min(r.height, Math.max(0, window.innerHeight * 0.6 - r.top));
      fill.style.height = `${reach}px`;
      for (const m of marks) {
        const y = m.getBoundingClientRect().top - r.top + 8;
        m.dataset.lit = y <= reach ? "true" : "false";
      }
    };
    const onScroll = () => {
      if (active && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      onScroll();
    });
    io.observe(list);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items.length]);

  return (
    <div className={cn("relative pl-10", className)} style={{ "--tide": color } as React.CSSProperties}>
      <style>{`@keyframes ombak-tide-crest{to{background-position-x:24px}}
[data-tide-mark]{transition:background-color .4s,box-shadow .4s,border-color .4s}
[data-tide-mark][data-lit=true]{background:var(--tide);border-color:var(--tide);box-shadow:0 0 0 4px color-mix(in oklch,var(--tide) 22%,transparent),0 0 16px var(--tide)}`}</style>
      {/* the empty channel and the water in it */}
      <div aria-hidden className="absolute top-2 bottom-2 left-[13px] w-[3px] rounded-full bg-current opacity-10" />
      <div ref={fillRef} aria-hidden className="absolute top-2 left-[13px] w-[3px] rounded-full" style={{ height: 0, background: `linear-gradient(to bottom, color-mix(in oklch, ${color} 40%, transparent), ${color})` }}>
        <span
          className="absolute -bottom-1.5 left-1/2 h-2 w-6 -translate-x-1/2 motion-reduce:!animate-none"
          style={{
            background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 8'%3E%3Cpath d='M0 4 Q6 0 12 4 T24 4' fill='none' stroke='${encodeURIComponent(color)}' stroke-width='2'/%3E%3C/svg%3E") repeat-x 0 0 / 24px 8px`,
            animation: "ombak-tide-crest 1.2s linear infinite",
          }}
        />
      </div>
      <ol ref={listRef} className="space-y-10">
      {items.map((item, i) => (
        <li key={i} className="relative">
          <span data-tide-mark className="absolute top-1.5 -left-10 ml-[8px] size-[13px] rounded-full border-2 border-current/25 bg-transparent" />
          {item.date && <p className="font-mono text-[11px] tracking-[0.14em] uppercase opacity-60">{item.date}</p>}
          <h3 className="mt-1 text-lg font-semibold tracking-tight">{item.title}</h3>
          {item.description && <p className="mt-1.5 max-w-prose text-sm leading-relaxed opacity-70">{item.description}</p>}
        </li>
      ))}
      </ol>
    </div>
  );
}
