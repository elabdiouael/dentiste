"use client";

import { useEffect, useRef } from "react";
import { Plus } from "lucide-react";
import styles from "./cursor-follower.module.css";

const INTERACTIVE = "a, button, [role='button'], label, summary, select, [data-cursor]";
const TEXT = "input:not([type='checkbox']):not([type='radio']):not([type='submit']), textarea, [contenteditable='true']";

/**
 * A soft ring that trails the mouse and changes shape with what is under it:
 * - links / buttons → grows into a filled halo
 * - `data-cursor="view"` (images) → big disc with a + icon
 * - text fields → fades away so the caret stays readable
 * The native cursor is kept (accessibility). Desktop only; nothing renders on touch.
 */
export function CursorFollower() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const r = ring.current!;
    const d = dot.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = -100, y = -100, cx = x, cy = y, raf = 0;

    const loop = () => {
      const k = calm ? 1 : 0.18;
      cx += (x - cx) * k;
      cy += (y - cy) * k;
      r.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      r.dataset.visible = "";
      d.dataset.visible = "";
      const t = e.target instanceof Element ? e.target : null;
      const custom = t?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor;
      const state = custom || (t?.closest(TEXT) ? "text" : t?.closest(INTERACTIVE) ? "link" : "default");
      if (r.dataset.state !== state) r.dataset.state = d.dataset.state = state;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onDown = () => (r.dataset.pressed = "");
    const onUp = () => delete r.dataset.pressed;
    const onLeave = () => {
      delete r.dataset.visible;
      delete d.dataset.visible;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={ring} className={styles.ring} aria-hidden data-state="default">
        <span className={styles.shape}>
          <Plus className={styles.icon} strokeWidth={2.5} />
        </span>
      </div>
      <div ref={dot} className={styles.dot} aria-hidden data-state="default" />
    </>
  );
}
