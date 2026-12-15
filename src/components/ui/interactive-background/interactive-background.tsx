import { cx as cn } from "@/lib/cx";
import styles from "./interactive-background.module.css";

/**
 * Dot-matrix background that lights up around the cursor, with a soft glow that
 * follows it. Put `data-spotlight` on the parent section (the pointer engine in
 * animations/pointer-effects.tsx feeds --mx / --my). On touch screens the light
 * drifts on its own so phones get the same life.
 */
export function InteractiveBackground({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <div aria-hidden className={cn(styles.root, tone === "dark" && styles.dark, className)}>
      <div className={styles.dots} />
      <div className={styles.lit} />
      <div className={styles.glow} />
    </div>
  );
}
