"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { WaveBackground } from "@/registry/ombak/wave-background/wave-background";

/**
 * Homepage hero: the sea surface. The front wave is painted in --sea-shallow, the same colour the
 * DepthSea layer starts at, so the waves pour straight into the page below. The cursor leaves
 * ripples on the surface and a click or tap splashes.
 */
export function HomeHero({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState("dark");

  // re-resolve var(--sea-shallow) when the theme flips; WaveBackground reads it on colors change
  useEffect(() => {
    const html = document.documentElement;
    const read = () => setTheme(html.classList.contains("dark") ? "dark" : "light");
    read();
    const mo = new MutationObserver(read);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  const colors = useMemo(
    () => (theme === "dark" ? ["#3fd1b0", "#138fa3", "#0b5e91", "var(--sea-shallow)"] : ["#7ff5d6", "#3fd1b0", "#138fa3", "var(--sea-shallow)"]),
    [theme],
  );

  return (
    <WaveBackground className="grain bg-[#050c16] text-white" colors={colors} baseline={0.9} amplitude={0.06} blur={3}>
      <SurfaceRipples />
      {children}
    </WaveBackground>
  );
}

type Ring = { x: number; y: number; r: number; max: number; life: number; speed: number };

/** Rings on the water where the pointer moves; a bigger splash on click or tap. */
function SurfaceRipples() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    const rings: Ring[] = [];
    const prev = { x: -999, y: -999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (now: number) => {
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (let i = rings.length - 1; i >= 0; i--) {
        const g = rings[i];
        g.r += g.speed * dt;
        g.life = 1 - g.r / g.max;
        if (g.life <= 0) {
          rings.splice(i, 1);
          continue;
        }
        const a = g.life * g.life;
        ctx.lineWidth = 1 + g.life;
        ctx.strokeStyle = `rgba(127, 245, 214, ${(a * 0.45).toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(g.x, g.y, Math.max(0, g.r), Math.max(0, g.r * 0.42), 0, 0, Math.PI * 2);
        ctx.stroke();
        if (g.r > 14) {
          ctx.strokeStyle = `rgba(127, 245, 214, ${(a * 0.18).toFixed(3)})`;
          ctx.beginPath();
          ctx.ellipse(g.x, g.y, g.r * 0.62, g.r * 0.26, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      raf = rings.length ? requestAnimationFrame(frame) : 0;
    };

    const drop = (x: number, y: number, max: number, speed: number) => {
      if (rings.length > 40) rings.shift();
      rings.push({ x, y, r: 0, max, life: 1, speed });
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const local = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const p = local(e);
      if (Math.hypot(p.x - prev.x, p.y - prev.y) < 46) return;
      prev.x = p.x;
      prev.y = p.y;
      drop(p.x, p.y, 70 + Math.random() * 40, 70);
    };
    const onDown = (e: PointerEvent) => {
      const p = local(e);
      drop(p.x, p.y, 240, 260);
      setTimeout(() => drop(p.x, p.y, 170, 200), 120);
      setTimeout(() => drop(p.x, p.y, 110, 150), 260);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerdown", onDown);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 -z-[5]" />;
}
