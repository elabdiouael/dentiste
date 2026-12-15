import { cx as cn } from "@/lib/cx";
import styles from "./aurora-background.module.css";

/**
 * Soft colour blobs that drift slowly (pure CSS, GPU-friendly radial gradients — no blur filter).
 * `tone="dark"` for ink / navy sections.
 */
export function AuroraBackground({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <div aria-hidden className={cn(styles.root, tone === "dark" && styles.dark, className)}>
      <span className={cn(styles.blob, styles.a)} />
      <span className={cn(styles.blob, styles.b)} />
      <span className={cn(styles.blob, styles.c)} />
    </div>
  );
}
