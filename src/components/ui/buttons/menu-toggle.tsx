"use client";

import { cx } from "@/lib/cx";
import styles from "./menu-toggle.module.css";

/** Hamburger whose three lines morph into an ✕ (no icon swap, one continuous motion). */
export function MenuToggle({ open, onToggle, labels, className }: { open: boolean; onToggle: () => void; labels: { open: string; close: string }; className?: string }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cx(styles.btn, open && styles.open, className)}
      aria-expanded={open}
      aria-label={open ? labels.close : labels.open}
    >
      <span className={styles.lines} aria-hidden>
        <span />
        <span />
        <span />
      </span>
    </button>
  );
}
