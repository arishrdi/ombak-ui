"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type WaveCompareProps = {
  /** Shown on the left of the divider. */
  before: ReactNode;
  /** Shown on the right of the divider. */
  after: ReactNode;
  /** Starting position of the divider, 0–100. Default 50 */
  initial?: number;
  /** How far the divider bends at rest, in px. Default 6 */
  amplitude?: number;
  /** Crests along the divider. Default 2 */
  waves?: number;
  /** Label read out for the left side. Default "Before" */
  beforeLabel?: string;
  /** Label read out for the right side. Default "After" */
  afterLabel?: string;
  className?: string;
};

/**
 * A before/after slider whose divider is a wave: it sways gently at rest and swells while you
 * drag it, then settles. Drag anywhere, or focus the handle and use the arrow keys (Home/End
 * jump to the ends). The divider is a role="slider". Holds a still curve for reduced-motion users.
 */
export function WaveCompare({
  before,
  after,
  initial = 50,
  amplitude = 6,
  waves = 2,
  beforeLabel = "Before",
  afterLabel = "After",
  className,
}: WaveCompareProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const beforeRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const knobRef = useRef<HTMLButtonElement>(null);
  const pos = useRef(Math.max(0, Math.min(100, initial)));
  const [value, setValue] = useState(Math.round(pos.current));
  const kick = useRef<() => void>(() => {});

  useEffect(() => {
    const wrap = wrapRef.current;
    const clip = beforeRef.current;
    const line = lineRef.current;
    const knob = knobRef.current;
    if (!wrap || !clip || !line || !knob) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let swell = 0; // extra bend while dragging, decays to 0
    let t = 0;
    let last = performance.now();

    const draw = () => {
      const x0 = (pos.current / 100) * w;
      const amp = amplitude + swell;
      const pts: string[] = [];
      let d = "";
      const N = 32;
      for (let i = 0; i <= N; i++) {
        const y = (i / N) * h;
        const x = x0 + Math.sin((i / N) * Math.PI * 2 * waves + t * 1.6) * amp * Math.sin((i / N) * Math.PI + 0.35);
        pts.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
        d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      clip.style.clipPath = `polygon(0 0, ${pts.join(", ")}, 0 ${h}px)`;
      line.setAttribute("d", d);
      knob.style.left = `${x0}px`;
    };
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      t += dt;
      swell *= Math.pow(0.08, dt);
      draw();
      raf = visible && !reduced ? requestAnimationFrame(frame) : 0;
    };
    kick.current = () => {
      swell = Math.min(amplitude * 3, swell + amplitude * 0.8);
      if (reduced) draw();
      else if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    const resize = () => {
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      draw();
    };
    const toPos = (clientX: number) => {
      const r = wrap.getBoundingClientRect();
      pos.current = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
      setValue(Math.round(pos.current));
      kick.current();
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse") e.preventDefault(); // no text selection while dragging
      wrap.setPointerCapture(e.pointerId);
      toPos(e.clientX);
    };
    const move = (e: PointerEvent) => {
      if (wrap.hasPointerCapture(e.pointerId)) toPos(e.clientX);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf && !reduced) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(wrap);
    resize();
    wrap.addEventListener("pointerdown", down);
    wrap.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener("pointerdown", down);
      wrap.removeEventListener("pointermove", move);
    };
  }, [amplitude, waves]);

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    const next = { ArrowLeft: pos.current - step, ArrowRight: pos.current + step, Home: 0, End: 100 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    pos.current = Math.max(0, Math.min(100, next));
    setValue(Math.round(pos.current));
    kick.current();
  };

  return (
    <div ref={wrapRef} className={cn("relative touch-pan-y overflow-hidden select-none", className)}>
      <div className="absolute inset-0 [&>*]:size-full">{after}</div>
      <div ref={beforeRef} className="absolute inset-0 [&>*]:size-full">
        {before}
      </div>
      <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
        <path ref={lineRef} fill="none" stroke="white" strokeWidth="2" style={{ filter: "drop-shadow(0 0 6px rgba(0,0,0,.35))" }} />
      </svg>
      <button
        ref={knobRef}
        type="button"
        role="slider"
        aria-label={`${beforeLabel} and ${afterLabel} comparison`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={`${value}% ${beforeLabel}`}
        onKeyDown={onKey}
        className="absolute top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-white text-slate-900 shadow-lg outline-none focus-visible:ring-4 focus-visible:ring-white/50"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M9 6 3 12l6 6M15 6l6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}
