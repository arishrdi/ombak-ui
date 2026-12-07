"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type DriftCarouselProps = {
  /** The slides. Each child becomes one item. */
  children: ReactNode;
  /** Space between items in px. Default 16 */
  gap?: number;
  /** How quickly a flick slows down, 0.8–0.99; higher glides longer. Default 0.94 */
  friction?: number;
  /** How far items bob while floating, in px. Default 6 */
  bob?: number;
  /** Accessible name. Default "Carousel" */
  label?: string;
  className?: string;
};

/**
 * A carousel that floats: drag or flick it and it glides to a stop, rubber-bands at the ends, and
 * its items bob and lean with the motion like boats on a swell. Works with mouse, touch, trackpad
 * scrolling and the arrow keys. Links inside stay clickable (a drag never counts as a click).
 * Reduced-motion users get the glide without the bobbing.
 */
export function DriftCarousel({ children, gap = 16, friction = 0.94, bob = 6, label = "Carousel", className }: DriftCarouselProps) {
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);

  useEffect(() => {
    const view = viewRef.current;
    const track = trackRef.current;
    if (!view || !track) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slides = Array.from(track.children) as HTMLElement[];
    let x = 0;
    let v = 0;
    let target: number | null = null;
    let dragging = false;
    let moved = 0;
    let lastX = 0;
    let lastT = 0;
    let raf = 0;
    let visible = true;
    let time = 0;
    let prev = performance.now();
    const min = () => Math.min(0, view.clientWidth - track.scrollWidth);

    const render = () => {
      track.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      if (reduced) return;
      const lean = Math.max(-6, Math.min(6, v * 0.25));
      slides.forEach((s, i) => {
        const y = Math.sin(time * 1.4 + i * 0.8) * bob * (0.35 + Math.min(1, Math.abs(v) / 20));
        s.style.transform = `translateY(${y.toFixed(1)}px) rotate(${(lean + Math.sin(time + i) * 0.4).toFixed(2)}deg)`;
      });
    };
    const frame = (now: number) => {
      const dt = Math.min((now - prev) / 16.67, 3);
      prev = now;
      time += dt / 60;
      if (!dragging) {
        if (target !== null) {
          v = (target - x) * 0.18;
          if (Math.abs(target - x) < 0.5) target = null;
        } else v *= Math.pow(friction, dt);
        x += v * dt;
        const lo = min();
        if (x > 0) x += (0 - x) * 0.2; // rubber band
        if (x < lo) x += (lo - x) * 0.2;
      }
      render();
      // without bobbing there is nothing to animate once the glide has settled
      const settled = reduced && !dragging && target === null && Math.abs(v) < 0.05 && x <= 0.5 && x >= min() - 0.5;
      raf = visible && !settled ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => {
      if (!raf) {
        prev = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const down = (e: PointerEvent) => {
      if (e.pointerType === "mouse") e.preventDefault(); // no text selection while dragging
      dragging = true;
      moved = 0;
      target = null;
      lastX = e.clientX;
      lastT = performance.now();
      view.setPointerCapture(e.pointerId);
      wake();
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const now = performance.now();
      moved += Math.abs(dx);
      const lo = min();
      x += x > 0 || x < lo ? dx * 0.35 : dx; // resist past the ends
      v = (dx / Math.max(1, now - lastT)) * 16.67;
      lastX = e.clientX;
      lastT = now;
    };
    const up = () => (dragging = false);
    const click = (e: MouseEvent) => {
      if (moved > 6) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      target = null;
      v = -e.deltaX * 0.3;
      x -= e.deltaX;
      wake();
    };
    const key = (e: KeyboardEvent) => {
      const step = (slides[0]?.offsetWidth ?? 200) + gap;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const base = target ?? x;
      target = Math.max(min(), Math.min(0, base + (e.key === "ArrowLeft" ? step : -step)));
      wake();
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    });
    io.observe(view);
    view.addEventListener("pointerdown", down);
    view.addEventListener("pointermove", move);
    view.addEventListener("pointerup", up);
    view.addEventListener("pointercancel", up);
    view.addEventListener("click", click, true);
    view.addEventListener("wheel", wheel, { passive: false });
    view.addEventListener("keydown", key);
    wake();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      view.removeEventListener("pointerdown", down);
      view.removeEventListener("pointermove", move);
      view.removeEventListener("pointerup", up);
      view.removeEventListener("pointercancel", up);
      view.removeEventListener("click", click, true);
      view.removeEventListener("wheel", wheel);
      view.removeEventListener("keydown", key);
    };
  }, [gap, friction, bob, items.length]);

  return (
    <div
      ref={viewRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      className={cn("relative cursor-grab touch-pan-y overflow-hidden py-4 outline-none select-none focus-visible:ring-4 focus-visible:ring-ring/40 active:cursor-grabbing", className)}
    >
      <div ref={trackRef} className="flex w-max will-change-transform" style={{ gap }}>
        {items.map((child, i) => (
          <div key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`} className="shrink-0 [&_img]:pointer-events-none">
            {child}
          </div>
        ))}
      </div>
    </div>
  );
}
