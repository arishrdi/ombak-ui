"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type WakeTrailProps = {
  /** Content the wake runs across. */
  children?: ReactNode;
  /** Color of the wake. Default "#bff7ff" */
  color?: string;
  /** Milliseconds a wake line lasts. Default 1400 */
  life?: number;
  /** Half-angle of the wake's V in degrees; real boats make 19.5°. Default 19.5 */
  angle?: number;
  className?: string;
};

type Crest = { x: number; y: number; dx: number; dy: number; born: number; speed: number };

/**
 * The V-shaped wake a boat leaves, behind your cursor or finger: crests peel off either side of
 * the path at the classic 19.5° and fade as they spread. Canvas 2D on top of the content (it
 * never blocks clicks), drawing only while a wake is fading. Off for reduced-motion users.
 */
export function WakeTrail({ children, color = "#bff7ff", life = 1400, angle = 19.5, className }: WakeTrailProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0;
    let h = 0;
    let raf = 0;
    let last: { x: number; y: number; t: number } | null = null;
    const crests: Crest[] = [];
    const spread = Math.tan((angle * Math.PI) / 180);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const frame = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = color;
      ctx.lineCap = "round";
      for (let i = crests.length - 1; i >= 0; i--) {
        const c = crests[i];
        const age = (now - c.born) / life;
        if (age >= 1) {
          crests.splice(i, 1);
          continue;
        }
        // each crest is a short arc on both arms of the V, sliding outward as it ages
        const reach = 18 + age * 70 * Math.min(1.6, c.speed);
        const [nx, ny] = [-c.dy, c.dx];
        ctx.globalAlpha = (1 - age) * (1 - age) * 0.55;
        ctx.lineWidth = 1.5 * (1 - age) + 0.5;
        for (const side of [-1, 1]) {
          const bx = c.x - c.dx * reach;
          const by = c.y - c.dy * reach;
          const ox = nx * reach * spread * side;
          const oy = ny * reach * spread * side;
          ctx.beginPath();
          ctx.moveTo(bx + ox * 0.55, by + oy * 0.55);
          ctx.quadraticCurveTo(bx + ox + c.dx * 4, by + oy + c.dy * 4, bx + ox * 1.35 - c.dx * 6, by + oy * 1.35 - c.dy * 6);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      raf = crests.length ? requestAnimationFrame(frame) : 0;
    };
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      const p = { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() };
      if (last) {
        const dx = p.x - last.x;
        const dy = p.y - last.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 14) return;
        const speed = dist / Math.max(8, p.t - last.t);
        if (crests.length < 160) crests.push({ x: p.x, y: p.y, dx: dx / dist, dy: dy / dist, born: p.t, speed });
        if (!raf) raf = requestAnimationFrame(frame);
      }
      last = p;
    };
    const onLeave = () => (last = null);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [color, life, angle]);

  return (
    <div ref={wrapRef} className={cn("relative isolate overflow-hidden", className)}>
      {children}
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 z-10" />
    </div>
  );
}
