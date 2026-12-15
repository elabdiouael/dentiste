import { GoogleIcon, Stars } from "@/components/site/icons";
import { initials } from "@/lib/utils";
import { cx } from "@/lib/cx";
import { SpotlightCard } from "./spotlight-card";
import styles from "./review-card.module.css";

/** Patient review. Hover: giant quote mark swings in, stars twinkle one by one, avatar ring spins. */
export function ReviewCard({
  author,
  body,
  rating,
  google,
  sourceLabel,
  fluid = false,
}: {
  author: string;
  body: string;
  rating: number;
  google: boolean;
  sourceLabel: string;
  fluid?: boolean;
}) {
  return (
    <SpotlightCard fx={fluid ? "view" : "touch"} className={cx(styles.card, fluid && styles.fluid)}>
      <figure className={styles.figure}>
        <span className={styles.quote} aria-hidden>
          “
        </span>
        <div className={styles.head}>
          <Stars rating={rating} className={styles.stars} />
          {google && <GoogleIcon className={styles.google} />}
        </div>
        <blockquote className={styles.body} dir="auto">
          “{body}”
        </blockquote>
        <figcaption className={styles.caption}>
          <span className={styles.avatar}>
            <span>{initials(author)}</span>
          </span>
          <span>
            <span className={styles.author}>{author}</span>
            <span className={styles.source}>{sourceLabel}</span>
          </span>
        </figcaption>
      </figure>
    </SpotlightCard>
  );
}
