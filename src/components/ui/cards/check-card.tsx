import { Check } from "lucide-react";
import styles from "./check-card.module.css";

/** Small checklist item. Hover: slides, the tick pops and a brand tint wipes across. */
export function CheckCard({ children, as: Comp = "li" }: { children: React.ReactNode; as?: "li" | "div" }) {
  return (
    <Comp className={styles.item} data-fx="view">
      <span className={styles.tick} aria-hidden>
        <Check strokeWidth={3} />
      </span>
      <span className={styles.text}>{children}</span>
    </Comp>
  );
}
