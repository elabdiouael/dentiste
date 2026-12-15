"use client";

import { useEffect } from "react";

/**
 * One tiny, document-wide pointer engine that drives the hover effects of
 * every component in components/ui — so those components stay server components.
 *
 * Opt-in with data attributes:
 * - `data-spotlight`        → writes --mx / --my (pointer position inside the element, px).
 *                             Nested spotlights all update (a card inside the hero, etc.).
 * - `data-tilt="10"`        → writes --rx / --ry (3D tilt, max degrees) and sets data-tilting.
 * - `data-magnetic="0.35"`  → writes --tx / --ty (element leans toward the cursor).
 *
 * Only runs with a precise pointer (mouse / trackpad). Tilt and magnetic are
 * skipped when the user prefers reduced motion.
 */
export function PointerEffects() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let last: PointerEvent | null = null;
    let tiltEl: HTMLElement | null = null;
    let magEl: HTMLElement | null = null;

    const clear = (el: HTMLElement | null, a: string, b: string, flag?: string) => {
      if (!el) return;
      el.style.removeProperty(a);
      el.style.removeProperty(b);
      if (flag) el.removeAttribute(flag);
    };

    const run = () => {
      frame = 0;
      const e = last;
      if (!e || !(e.target instanceof Element)) return;
      const { clientX: x, clientY: y } = e;

      // Spotlight — every [data-spotlight] ancestor.
      let s = e.target.closest<HTMLElement>("[data-spotlight]");
      while (s) {
        const r = s.getBoundingClientRect();
        s.style.setProperty("--mx", `${x - r.left}px`);
        s.style.setProperty("--my", `${y - r.top}px`);
        s = s.parentElement?.closest<HTMLElement>("[data-spotlight]") ?? null;
      }

      if (calm.matches) return;

      // Tilt
      const t = e.target.closest<HTMLElement>("[data-tilt]");
      if (tiltEl !== t) clear(tiltEl, "--rx", "--ry", "data-tilting");
      tiltEl = t;
      if (t) {
        const r = t.getBoundingClientRect();
        const max = Number(t.dataset.tilt) || 8;
        const px = (x - r.left) / r.width - 0.5;
        const py = (y - r.top) / r.height - 0.5;
        t.style.setProperty("--rx", `${(-py * max).toFixed(2)}deg`);
        t.style.setProperty("--ry", `${(px * max).toFixed(2)}deg`);
        t.setAttribute("data-tilting", "");
      }

      // Magnetic
      const m = e.target.closest<HTMLElement>("[data-magnetic]");
      if (magEl !== m) clear(magEl, "--tx", "--ty");
      magEl = m;
      if (m) {
        const r = m.getBoundingClientRect();
        const k = Number(m.dataset.magnetic) || 0.3;
        m.style.setProperty("--tx", `${((x - r.left - r.width / 2) * k).toFixed(1)}px`);
        m.style.setProperty("--ty", `${((y - r.top - r.height / 2) * k).toFixed(1)}px`);
      }
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(run);
    };
    const onLeave = () => {
      clear(tiltEl, "--rx", "--ry", "data-tilting");
      clear(magEl, "--tx", "--ty");
      tiltEl = magEl = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return null;
}
