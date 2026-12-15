import { cx as cn } from "@/lib/cx";
import styles from "./noise-overlay.module.css";

/** Film-grain texture over dark surfaces — adds depth to flat colour. */
export function NoiseOverlay({ className }: { className?: string }) {
  return <div aria-hidden className={cn(styles.noise, className)} />;
}
