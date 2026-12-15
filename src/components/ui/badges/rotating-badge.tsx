import { useId, type ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./rotating-badge.module.css";

/**
 * Circular stamp: text runs around a circle that slowly rotates, an icon sits in the middle.
 * Hover / touch: the ring spins faster in the other direction and the centre pops.
 */
export function RotatingBadge({ text, icon, className }: { text: string; icon: ReactNode; className?: string }) {
  const id = useId();
  const label = `${text} · ${text} · `;
  return (
    <div className={cx(styles.badge, className)} data-fx="touch" aria-hidden>
      <svg viewBox="0 0 100 100" className={styles.ring}>
        <defs>
          <path id={id} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className={styles.text}>
          <textPath href={`#${id}`} textLength="236" lengthAdjust="spacingAndGlyphs">
            {label}
          </textPath>
        </text>
      </svg>
      <span className={styles.core}>{icon}</span>
    </div>
  );
}
