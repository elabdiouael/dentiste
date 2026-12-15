"use client";

import { useEffect } from "react";

const BAND = "-40% 0px -40% 0px"; // the middle 20% of the screen
const HOLD = 450; // ms the touched state lingers after the finger lifts

/**
 * Hover for phones. Touch screens have no :hover, so this engine sets
 * `data-active` on elements that opt in with `data-fx`; their CSS Modules
 * style `[data-active]` exactly like `:hover` (inside `@media (hover: none)`).
 *
 * - `data-fx="touch"` → active while the finger is on it (buttons, chips…)
 * - `data-fx="view"`  → also active while it crosses the middle of the screen
 *                       during scroll, so cards come alive as you read.
 * The touch point is written to --mx / --my so glows start under the finger.
 * Passive listeners only — scrolling is never blocked.
 */
export function TouchEffects() {
  useEffect(() => {
    if (!matchMedia("(hover: none)").matches) return;

    const inBand = new Set<Element>();
    const pressed = new Set<Element>();
    const timers = new WeakMap<Element, number>();
    const sync = (el: Element) => {
      if (inBand.has(el) || pressed.has(el)) el.setAttribute("data-active", "");
      else el.removeAttribute("data-active");
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inBand.add(e.target);
          else inBand.delete(e.target);
          sync(e.target);
        }
      },
      { rootMargin: BAND },
    );
    const watched = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll('[data-fx="view"]').forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    };
    scan();
    // New content after client-side navigation
    let queued = 0;
    const mo = new MutationObserver(() => {
      if (!queued) queued = requestAnimationFrame(() => ((queued = 0), scan()));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || !(e.target instanceof Element)) return;
      const el = e.target.closest<HTMLElement>("[data-fx]");
      if (!el) return;
      // glow under the finger: on the element and every spotlight ancestor
      let s: HTMLElement | null = el;
      while (s) {
        const r = s.getBoundingClientRect();
        s.style.setProperty("--mx", `${e.clientX - r.left}px`);
        s.style.setProperty("--my", `${e.clientY - r.top}px`);
        s = s.parentElement?.closest<HTMLElement>("[data-spotlight]") ?? null;
      }
      clearTimeout(timers.get(el));
      pressed.add(el);
      sync(el);
      const release = () => {
        timers.set(
          el,
          window.setTimeout(() => {
            pressed.delete(el);
            sync(el);
          }, HOLD),
        );
        window.removeEventListener("pointerup", release);
        window.removeEventListener("pointercancel", release);
      };
      window.addEventListener("pointerup", release, { passive: true });
      window.addEventListener("pointercancel", release, { passive: true });
    };
    document.addEventListener("pointerdown", onDown, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(queued);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return null;
}
