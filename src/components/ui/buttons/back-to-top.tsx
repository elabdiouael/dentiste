import { ArrowUp } from "lucide-react";
import styles from "./back-to-top.module.css";

/**
 * Floating "back to top" button with a ring that fills as you scroll.
 * Appears after the first screen. Pure CSS (scroll-driven) + a plain anchor: no JavaScript.
 */
export function BackToTop({ label }: { label: string }) {
  return (
    <a href="#main" className={styles.btn} aria-label={label} title={label} data-fx="touch" data-magnetic="0.3">
      <svg className={styles.ring} viewBox="0 0 48 48" aria-hidden>
        <circle cx="24" cy="24" r="22" className={styles.track} />
        <circle cx="24" cy="24" r="22" className={styles.progress} pathLength="100" />
      </svg>
      <ArrowUp className={styles.icon} aria-hidden />
    </a>
  );
}
