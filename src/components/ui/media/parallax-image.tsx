import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./parallax-image.module.css";

/**
 * Image frame with depth:
 * - scroll parallax: the picture drifts inside its frame as the page scrolls (pure CSS)
 * - desktop hover: 3D tilt + a glossy glare that follows the cursor
 * Put a `fill` next/image (or anything) as children; size the frame with className.
 */
export function ParallaxImage({ children, tilt = 6, glare = true, className, overlay }: { children: ReactNode; tilt?: number; glare?: boolean; className?: string; overlay?: ReactNode }) {
  return (
    <div className={cx(styles.frame, className)} data-tilt={tilt || undefined} data-spotlight="" data-fx="view">
      <div className={styles.inner}>{children}</div>
      {overlay}
      {glare && <span className={styles.glare} aria-hidden />}
    </div>
  );
}
