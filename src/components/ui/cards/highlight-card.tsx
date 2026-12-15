import type { ReactNode } from "react";
import { SpotlightCard } from "./spotlight-card";
import styles from "./highlight-card.module.css";

/** Icon + short pitch. Transparent at rest; on hover it becomes a lit card and the icon morphs into a spinning disc. */
export function HighlightCard({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <SpotlightCard className={styles.card} lift>
      <span className={styles.icon}>{icon}</span>
      <div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.text}>{text}</p>
      </div>
    </SpotlightCard>
  );
}
