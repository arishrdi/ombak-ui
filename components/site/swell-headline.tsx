"use client";

import { Fragment, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Part = { text: string; className?: string; bob?: boolean };

/**
 * Hero headline that floats on the water. Letters surface one by one on load, the `bob` parts keep
 * rolling gently, letters lift as the cursor passes over them, and a click anywhere in the closest
 * `[data-hero]` sends a ring of swell outward through the text.
 *
 * Three nested spans per letter keep the effects apart: surfacing (CSS), bobbing (CSS) and the
 * pointer swell (JS transforms). Screen readers get the plain text; reduced motion gets static text.
 */
export function SwellHeadline({ parts, className }: { parts: Part[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const label = parts.map((p) => p.text).join(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = el.closest<HTMLElement>("[data-hero]") ?? el;
    const chars = Array.from(el.querySelectorAll<HTMLElement>("[data-swell]"));
    let centers: { x: number; y: number }[] = [];
    const offsets = new Float32Array(chars.length);
    const pointer = { x: 0, y: 0, on: false };
    let splash: { x: number; y: number; t: number } | null = null;
    let raf = 0;
    let fontPx = 64;

    // letter centres relative to the headline, minus the swell currently applied
    const measure = () => {
      fontPx = parseFloat(getComputedStyle(el).fontSize) || 64;
      const base = el.getBoundingClientRect();
      centers = chars.map((c, i) => {
        const r = c.getBoundingClientRect();
        return { x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height / 2 - offsets[i] };
      });
    };

    const tick = (now: number) => {
      const base = el.getBoundingClientRect();
      const px = pointer.x - base.left;
      const py = pointer.y - base.top;
      const radius = fontPx * 1.6;
      let moving = false;
      for (let i = 0; i < chars.length; i++) {
        const c = centers[i];
        let target = 0;
        if (pointer.on) {
          const d = Math.hypot(c.x - px, (c.y - py) * 1.4);
          target -= Math.exp(-((d / radius) ** 2)) * fontPx * 0.16;
        }
        if (splash) {
          const age = (now - splash.t) / 1000;
          const d = Math.hypot(c.x - (splash.x - base.left), c.y - (splash.y - base.top));
          const front = age * 900;
          const band = fontPx * 1.2;
          target -= Math.exp(-(((d - front) / band) ** 2)) * Math.exp(-age * 1.6) * fontPx * 0.22;
        }
        offsets[i] += (target - offsets[i]) * 0.18;
        if (Math.abs(offsets[i]) > 0.05 || Math.abs(target) > 0.05) moving = true;
        chars[i].style.transform = `translate3d(0, ${offsets[i].toFixed(2)}px, 0)`;
      }
      if (splash && now - splash.t > 3000) splash = null;
      raf = moving || pointer.on || splash ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.on = true;
      wake();
    };
    const onLeave = () => {
      pointer.on = false;
    };
    const onDown = (e: PointerEvent) => {
      splash = { x: e.clientX, y: e.clientY, t: performance.now() };
      wake();
    };

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    document.fonts?.ready.then(measure);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerdown", onDown);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
    };
  }, []);

  let n = 0;
  return (
    <h1 ref={ref} aria-label={label} className={className}>
      {parts.map((part, p) => (
        <span key={p} aria-hidden className={cn("inline", part.className)}>
          {part.text.split(" ").map((word, w, words) => (
            <Fragment key={w}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((ch) => {
                const i = n++;
                return (
                  <span key={i} className="surface-in inline-block" style={{ "--i": i } as React.CSSProperties}>
                    <span className={cn("inline-block", part.bob && "bob")} style={{ "--b": i } as React.CSSProperties}>
                      <span data-swell className="inline-block will-change-transform">
                        {ch}
                      </span>
                    </span>
                  </span>
                );
              })}
            </span>
            {w < words.length - 1 && " "}
            </Fragment>
          ))}
          {p < parts.length - 1 && " "}
        </span>
      ))}
    </h1>
  );
}
