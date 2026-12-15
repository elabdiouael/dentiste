import { SpotlightCard } from "./spotlight-card";
import styles from "./step-card.module.css";

/** Process step on dark sections. Hover: the outlined number fills with a gradient, a progress bar draws along the top. */
export function StepCard({ index, title, text }: { index: number; title: string; text: string }) {
  return (
    <SpotlightCard tone="glass" tilt={6} className={styles.card}>
      <span className={styles.bar} aria-hidden />
      <span className={styles.number} data-n={String(index + 1).padStart(2, "0")}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{text}</p>
    </SpotlightCard>
  );
}
