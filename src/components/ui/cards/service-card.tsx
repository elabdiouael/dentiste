import { ArrowUpRight, Clock } from "lucide-react";
import { ServiceIcon } from "@/components/site/icons";
import { cx } from "@/lib/cx";
import { SpotlightCard } from "./spotlight-card";
import styles from "./service-card.module.css";

/**
 * Service tile. Hover: icon tile flips and fills, arrow rotates into a filled
 * disc, title gets an underline that draws itself, background index number slides in.
 */
export function ServiceCard({
  href,
  icon,
  title,
  summary,
  duration,
  index,
  featured = false,
}: {
  href: string;
  icon: string;
  title: string;
  summary: string;
  duration: string;
  index: number;
  featured?: boolean;
}) {
  return (
    <SpotlightCard href={href} tone={featured ? "dark" : "light"} tilt={5} className={cx(styles.card, featured && styles.featured)}>
      {featured && <span className={styles.halo} aria-hidden />}
      <span className={styles.index} aria-hidden>
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className={styles.top}>
        <span className={styles.iconTile}>
          <ServiceIcon name={icon} className={styles.iconSvg} strokeWidth={1.8} />
        </span>
        <span className={styles.arrow} aria-hidden>
          <ArrowUpRight />
        </span>
      </div>
      <h3 className={styles.title}>
        <span className={styles.underline}>{title}</span>
      </h3>
      <p className={styles.summary}>{summary}</p>
      <p className={styles.meta}>
        <Clock /> {duration}
      </p>
    </SpotlightCard>
  );
}
