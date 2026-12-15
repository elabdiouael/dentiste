import { cx as cn } from "@/lib/cx";
import styles from "./grid-background.module.css";

/** Fine blueprint grid that fades out toward the bottom. Decorative, sits behind content. */
export function GridBackground({ invert = false, className }: { invert?: boolean; className?: string }) {
  return <div aria-hidden className={cn(styles.grid, invert && styles.invert, className)} />;
}
