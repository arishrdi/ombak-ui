"use client";

import { useEffect, useRef } from "react";

export type GhostMode = "hover" | "click";

type Player = { el: HTMLElement; run: () => Promise<void> };

/*
 * One conductor for the whole page: visible cards take turns, so only one ghost moves at a time.
 * The ghost waits while the visitor is using a real mouse (any trusted pointermove in the last few
 * seconds) and never runs for reduced-motion users.
 */
const players = new Set<Player>();
let lastUser = 0;
let looping = false;
let cursor = 0;

const IDLE_MS = 2500;
const REST_MS = 1400;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

function visibleEnough(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const h = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
  return r.height > 0 && h / r.height > 0.85 && r.left >= 0 && r.right <= window.innerWidth;
}

async function conduct() {
  if (looping) return;
  looping = true;
  while (players.size) {
    const ready = Date.now() - lastUser > IDLE_MS && document.visibilityState === "visible";
    // DOM order, so the ghost reads the grid left to right, top to bottom
    const list = [...players].sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    const visible = ready ? list.filter((p) => visibleEnough(p.el)) : [];
    if (visible.length) {
      const next = visible[cursor++ % visible.length];
      await next.run();
      await sleep(REST_MS);
    } else {
      await sleep(500);
    }
  }
  looping = false;
}

/* ---------- synthetic pointer ---------- */

function chainOf(el: Element | null) {
  const out: Element[] = [];
  for (let n = el; n; n = n.parentElement) out.push(n);
  return out;
}

function makePointer() {
  let target: Element | null = null;
  const fire = (el: Element, type: string, x: number, y: number, bubbles = true) => {
    const init = { bubbles, cancelable: true, composed: true, clientX: x, clientY: y, view: window };
    if (type.startsWith("pointer")) el.dispatchEvent(new PointerEvent(type, { ...init, pointerId: 31, pointerType: "mouse", isPrimary: true }));
    else el.dispatchEvent(new MouseEvent(type, init));
  };

  const moveTo = (x: number, y: number, next: Element | null) => {
    if (next !== target) {
      const before = chainOf(target);
      const after = chainOf(next);
      if (target) {
        fire(target, "pointerout", x, y);
        fire(target, "mouseout", x, y);
      }
      for (const el of before) if (!after.includes(el)) {
        fire(el, "pointerleave", x, y, false);
        fire(el, "mouseleave", x, y, false);
      }
      if (next) {
        fire(next, "pointerover", x, y);
        fire(next, "mouseover", x, y);
      }
      for (const el of [...after].reverse()) if (!before.includes(el)) {
        fire(el, "pointerenter", x, y, false);
        fire(el, "mouseenter", x, y, false);
      }
      target = next;
    }
    if (target) {
      fire(target, "pointermove", x, y);
      fire(target, "mousemove", x, y);
    }
  };

  const click = (x: number, y: number) => {
    if (!target) return;
    fire(target, "pointerdown", x, y);
    fire(target, "mousedown", x, y);
    fire(target, "pointerup", x, y);
    fire(target, "mouseup", x, y);
    // never click through to a link: the ghost should demo, not navigate
    if (!target.closest("a")) fire(target, "click", x, y);
  };

  return { moveTo, click, leave: (x: number, y: number) => moveTo(x, y, null) };
}

/* ---------- the ghost ---------- */

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * A soft "fingertip" that plays a card's preview when nobody is: it drifts in, circles the
 * middle (and taps, in click mode), then drifts out. Place it inside the preview area; it drives
 * the preview with synthetic pointer events, so hover effects run without a real cursor.
 */
export function GhostCursor({ mode = "hover" }: { mode?: GhostMode }) {
  const dotRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const area = dot?.parentElement;
    if (!dot || !area) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let userOver = false;
    const onTrusted = (e: PointerEvent) => {
      if (e.isTrusted && e.pointerType === "mouse") lastUser = Date.now();
    };
    const onEnter = (e: PointerEvent) => e.isTrusted && (userOver = true);
    const onLeave = (e: PointerEvent) => e.isTrusted && (userOver = false);
    window.addEventListener("pointermove", onTrusted, { passive: true });
    area.addEventListener("pointerenter", onEnter);
    area.addEventListener("pointerleave", onLeave);

    const run = async () => {
      if (userOver) return;
      const pointer = makePointer();
      const r = area.getBoundingClientRect();
      // a path in 0..1 units of the area: in from the lower right, a loop round the middle, out
      const at = (t: number): [number, number] => {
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
      const D = 3200;
      const start = performance.now();
      let clicked = false;
      dot.dataset.on = "true";
      await new Promise<void>((done) => {
        const frame = (now: number) => {
          const t = Math.min(1, (now - start) / D);
          const [u, v] = at(t);
          const x = r.left + u * r.width;
          const y = r.top + v * r.height;
          dot.style.transform = `translate(${(u * r.width).toFixed(1)}px, ${(v * r.height).toFixed(1)}px)`;
          // stop the moment the visitor takes over, or the card scrolls away
          if (userOver || Date.now() - lastUser < 200 || !visibleEnough(area)) {
            pointer.leave(x, y);
            return done();
          }
          // the edges of the path stay inside the area, so elementFromPoint finds the preview
          const inside = u > 0.02 && u < 0.98 && v > 0.02 && v < 0.98;
          pointer.moveTo(x, y, inside ? document.elementFromPoint(x, y) : null);
          if (mode === "click" && !clicked && t > 0.3) {
            clicked = true;
            dot.dataset.press = "true";
            pointer.click(x, y);
            setTimeout(() => (dot.dataset.press = "false"), 180);
          }
          if (t < 1) requestAnimationFrame(frame);
          else {
            pointer.leave(x, y);
            done();
          }
        };
        requestAnimationFrame(frame);
      });
      dot.dataset.on = "false";
    };

    const player: Player = { el: area, run };
    players.add(player);
    conduct();
    return () => {
      players.delete(player);
      window.removeEventListener("pointermove", onTrusted);
      area.removeEventListener("pointerenter", onEnter);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, [mode]);

  return <span ref={dotRef} aria-hidden data-on="false" className="ghost-cursor" />;
}
