"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type DemoCursorProps = {
  /** The thing to demo: anything that reacts to hover, pointer moves or clicks. */
  children?: ReactNode;
  /** "hover" circles over it; "click" also taps once. Default "hover" */
  mode?: "hover" | "click";
  /** Milliseconds for one pass. Default 3200 */
  duration?: number;
  /** Milliseconds the mouse must be still before the ghost plays. Default 2500 */
  idle?: number;
  /** Color of the fingertip. Default "#5ef0c8" */
  color?: string;
  className?: string;
};

type Player = { el: HTMLElement; run: () => Promise<void> };

// one conductor per page: visible demos take turns, so only one ghost moves at a time
const players = new Set<Player>();
let lastUser = 0;
let looping = false;
let turn = 0;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const onTrusted = (e: PointerEvent) => {
  if (e.isTrusted && e.pointerType === "mouse") lastUser = Date.now();
};

function inView(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const h = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
  return r.height > 0 && h / r.height > 0.85 && r.left >= 0 && r.right <= window.innerWidth;
}

async function conduct(idleFor: () => number) {
  if (looping) return;
  looping = true;
  while (players.size) {
    const ready = Date.now() - lastUser > idleFor() && document.visibilityState === "visible";
    const list = [...players].sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    const visible = ready ? list.filter((p) => inView(p.el)) : [];
    if (visible.length) {
      await visible[turn++ % visible.length].run();
      await sleep(1400);
    } else await sleep(500);
  }
  looping = false;
}

const chainOf = (el: Element | null) => {
  const out: Element[] = [];
  for (let n = el; n; n = n.parentElement) out.push(n);
  return out;
};

/** Synthetic pointer that fires the same enter/over/move/leave sequence a real mouse would. */
function syntheticPointer() {
  let target: Element | null = null;
  const fire = (el: Element, type: string, x: number, y: number, bubbles = true) => {
    const init = { bubbles, cancelable: true, composed: true, clientX: x, clientY: y, view: window };
    el.dispatchEvent(type.startsWith("pointer") ? new PointerEvent(type, { ...init, pointerId: 31, pointerType: "mouse", isPrimary: true }) : new MouseEvent(type, init));
  };
  const moveTo = (x: number, y: number, next: Element | null) => {
    if (next !== target) {
      const [before, after] = [chainOf(target), chainOf(next)];
      if (target) ["pointerout", "mouseout"].forEach((t) => fire(target!, t, x, y));
      before.filter((el) => !after.includes(el)).forEach((el) => ["pointerleave", "mouseleave"].forEach((t) => fire(el, t, x, y, false)));
      if (next) ["pointerover", "mouseover"].forEach((t) => fire(next, t, x, y));
      after.filter((el) => !before.includes(el)).reverse().forEach((el) => ["pointerenter", "mouseenter"].forEach((t) => fire(el, t, x, y, false)));
      target = next;
    }
    if (target) ["pointermove", "mousemove"].forEach((t) => fire(target!, t, x, y));
  };
  const click = (x: number, y: number) => {
    if (!target) return;
    ["pointerdown", "mousedown", "pointerup", "mouseup"].forEach((t) => fire(target!, t, x, y));
    if (!target.closest("a")) fire(target, "click", x, y); // demo, never navigate
  };
  return { moveTo, click };
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const path = (t: number): [number, number] => {
  if (t < 0.25) {
    const k = ease(t / 0.25);
    return [0.9 - 0.4 * k, 0.95 - 0.45 * k];
  }
  if (t < 0.8) {
    const a = ((t - 0.25) / 0.55) * Math.PI * 2;
    return [0.5 + Math.sin(a) * 0.22, 0.5 - Math.sin(a * 2) * 0.12];
  }
  const k = ease((t - 0.8) / 0.2);
  return [0.5 + 0.42 * k, 0.5 - 0.35 * k];
};

/**
 * A ghost fingertip that plays hover and click effects by itself while nobody is using a mouse:
 * it drifts in, loops round the middle (tapping once in click mode) and drifts out. Great for
 * showcases on touch screens and for idle visitors. It drives its children with synthetic
 * pointer events, takes turns with other demos on the page, steps aside the moment a real mouse
 * moves, never follows links, and stays off for reduced-motion users.
 */
export function DemoCursor({ children, mode = "hover", duration = 3200, idle = 2500, color = "#5ef0c8", className }: DemoCursorProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const area = areaRef.current;
    const dot = dotRef.current;
    if (!area || !dot || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let userOver = false;
    const enter = (e: PointerEvent) => e.isTrusted && (userOver = true);
    const leave = (e: PointerEvent) => e.isTrusted && (userOver = false);
    window.addEventListener("pointermove", onTrusted, { passive: true });
    area.addEventListener("pointerenter", enter);
    area.addEventListener("pointerleave", leave);

    const run = () =>
      new Promise<void>((done) => {
        if (userOver) return done();
        const pointer = syntheticPointer();
        const r = area.getBoundingClientRect();
        const start = performance.now();
        let tapped = false;
        dot.style.opacity = "1";
        const finish = (x: number, y: number) => {
          pointer.moveTo(x, y, null);
          dot.style.opacity = "0";
          done();
        };
        const frame = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const [u, v] = path(t);
          const [x, y] = [r.left + u * r.width, r.top + v * r.height];
          dot.style.transform = `translate(${u * r.width}px, ${v * r.height}px)`;
          if (userOver || Date.now() - lastUser < 200 || !inView(area)) return finish(x, y);
          const inside = u > 0.02 && u < 0.98 && v > 0.02 && v < 0.98;
          pointer.moveTo(x, y, inside ? document.elementFromPoint(x, y) : null);
          if (mode === "click" && !tapped && t > 0.3) {
            tapped = true;
            pointer.click(x, y);
            dot.style.scale = "0.7";
            setTimeout(() => (dot.style.scale = "1"), 180);
          }
          if (t < 1) requestAnimationFrame(frame);
          else finish(x, y);
        };
        requestAnimationFrame(frame);
      });

    const player = { el: area, run };
    players.add(player);
    conduct(() => idle);
    return () => {
      players.delete(player);
      if (!players.size) window.removeEventListener("pointermove", onTrusted);
      area.removeEventListener("pointerenter", enter);
      area.removeEventListener("pointerleave", leave);
    };
  }, [mode, duration, idle]);

  return (
    <div ref={areaRef} className={cn("relative", className)}>
      {children}
      <span
        ref={dotRef}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-10 -mt-[13px] -ml-[13px] size-[26px] rounded-full opacity-0 transition-[opacity,scale] duration-300"
        style={{
          background: `radial-gradient(circle, ${color} 0 3px, color-mix(in oklch, ${color} 18%, transparent) 4px)`,
          boxShadow: `0 0 0 1px color-mix(in oklch, ${color} 55%, transparent), 0 0 18px color-mix(in oklch, ${color} 35%, transparent)`,
        }}
      />
    </div>
  );
}
