import { Fragment, type CSSProperties } from "react";
import { cx as cn } from "@/lib/cx";
import styles from "./split-text.module.css";

/**
 * Splits a sentence into words that rise one after another out of a clipping mask.
 * `now` plays on load (hero titles); otherwise the words rise as they scroll into view.
 * Screen readers get the full sentence once (sr-only copy), not word fragments.
 */
export function SplitText({
  text,
  now = false,
  delay = 0,
  stagger = 0.06,
  className,
  wordClassName,
}: {
  text: string;
  now?: boolean;
  delay?: number;
  stagger?: number;
  className?: string;
  wordClassName?: string;
}) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <span className={cn(styles.root, now ? styles.now : styles.scroll, className)}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        // the space must sit outside the inline-block mask, or it collapses
        <Fragment key={i}>
          <span className={styles.mask} aria-hidden>
            <span className={cn(styles.word, wordClassName)} style={{ "--i": i, "--d": `${delay + i * stagger}s` } as CSSProperties}>
              {w}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}
