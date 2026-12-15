import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Eyebrow } from "../badges/eyebrow";
import { Reveal } from "../animations/reveal";
import { SplitText } from "../animations/split-text";
import styles from "./section-heading.module.css";

/** Section title block: eyebrow pill, title whose words rise in on scroll, optional lead paragraph. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
  className,
  invert = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  align?: "start" | "center";
  className?: string;
  invert?: boolean;
}) {
  return (
    <div className={cx(styles.root, align === "center" && styles.center, invert && styles.invert, className)}>
      {eyebrow && (
        <Reveal effect="scale">
          <Eyebrow invert={invert}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <h2 className={cx("h-section", styles.title)}>{typeof title === "string" ? <SplitText text={title} /> : title}</h2>
      {subtitle && (
        <Reveal delay={0.1}>
          <p className={cx("lead", styles.subtitle)}>{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
