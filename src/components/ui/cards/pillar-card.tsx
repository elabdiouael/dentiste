import type { ReactNode } from "react";
import { SpotlightCard } from "./spotlight-card";
import styles from "./pillar-card.module.css";

/** Value / pillar card. Hover: the icon bounces up onto a growing colour blob, a wave of colour rises from the bottom. */
export function PillarCard({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <SpotlightCard tilt={6} className={styles.card}>
      <span className={styles.wave} aria-hidden />
      <span className={styles.icon}>{icon}</span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{text}</p>
    </SpotlightCard>
  );
}
