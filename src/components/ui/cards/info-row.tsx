import type { ReactNode } from "react";
import styles from "./info-row.module.css";

/** Contact line (address, phone, email): icon tile flips and fills on hover, value gets an underline. */
export function InfoRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className={styles.row} data-fx="view">
      <span className={styles.icon}>{icon}</span>
      <span>
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>{children}</span>
      </span>
    </li>
  );
}
