"use client";

import { useEffect, useRef } from "react";

/** Deepest point of the page, in metres. */
const MAX_DEPTH = 1000;

/**
 * Homepage "dive": a fixed sea layer behind the page whose colour sinks from shallow teal to the
 * abyss as you scroll, plus a depth gauge and live depth readouts on `[data-depth-mark]` labels.
 *
 * Depth is measured at the middle of the viewport, from the bottom of `#surface` (0 m) to the end
 * of the page (MAX_DEPTH). A mark shows the depth of its own position, so it matches the gauge when
 * it scrolls through the middle of the screen. Only CSS variables and text nodes change per frame:
 * no React renders while scrolling.
 */
export function DepthSea() {
  const seaRef = useRef<HTMLDivElement>(null);
  const gaugeRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sea = seaRef.current;
    const gauge = gaugeRef.current;
    const value = valueRef.current;
    const surface = document.getElementById("surface");
    if (!sea || !gauge || !value || !surface) return;

    let top = 0; // page y of the surface line
    let span = 1; // page px from the surface line to the bottom
    let raf = 0;
    let shown = "";

    const depthAt = (y: number) => Math.min(1, Math.max(0, (y - top) / span));
    const metres = (d: number) => Math.round((d * MAX_DEPTH) / 5) * 5;

    const measure = () => {
      const r = surface.getBoundingClientRect();
      top = r.bottom + window.scrollY;
      span = Math.max(1, document.documentElement.scrollHeight - top);
      document.querySelectorAll<HTMLElement>("[data-depth-mark]").forEach((el) => {
        const out = el.querySelector("[data-depth-value]");
        if (out) out.textContent = String(metres(depthAt(el.getBoundingClientRect().top + window.scrollY)));
      });
      update();
    };

    const update = () => {
      raf = 0;
      const mid = window.scrollY + window.innerHeight / 2;
      const d = depthAt(mid);
      sea.style.setProperty("--depth", d.toFixed(4));
      gauge.style.setProperty("--depth", d.toFixed(4));
      gauge.dataset.under = mid > top ? "true" : "false";
      const text = String(metres(d));
      if (text !== shown) value.textContent = shown = text;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <div ref={seaRef} aria-hidden className="depth-sea pointer-events-none fixed inset-0 -z-10" />
      <div
        ref={gaugeRef}
        aria-hidden
        data-under="false"
        className="depth-gauge pointer-events-none fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase lg:flex"
      >
        <span>Depth</span>
        <span className="relative h-40 w-px bg-foreground/10">
          <span className="absolute inset-x-0 top-0 h-[calc(var(--depth,0)*100%)] bg-gradient-to-b from-surf/70 to-surf/10" />
          <span className="absolute -left-[3px] size-[7px] rounded-full bg-surf shadow-[0_0_12px_var(--surf)] [top:calc(var(--depth,0)*100%-3px)]" />
        </span>
        <span className="text-foreground tabular-nums">
          <span ref={valueRef}>0</span> m
        </span>
      </div>
    </>
  );
}

/** Section label that reads out its own depth, e.g. "120 m · Blocks & templates". */
export function DepthMark({ children }: { children: React.ReactNode }) {
  return (
    <p data-depth-mark className="eyebrow">
      <span className="text-foreground/80 tabular-nums">
        <span data-depth-value>0</span> m
      </span>
      <span className="text-muted-foreground/50">/</span>
      {children}
    </p>
  );
}
