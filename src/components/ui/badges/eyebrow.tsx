import type { ReactNode } from "react";
import { cx as cn } from "@/lib/cx";
import styles from "./eyebrow.module.css";

/** Small pill above headings: pulsing dot + a light sheen that sweeps across on hover. */
export function Eyebrow({ children, invert = false, dot = true, className }: { children: ReactNode; invert?: boolean; dot?: boolean; className?: string }) {
  return (
    <span className={cn(styles.pill, invert && styles.invert, className)}>
      {dot && <span className={styles.dot} aria-hidden />}
      {children}
    </span>
  );
}
