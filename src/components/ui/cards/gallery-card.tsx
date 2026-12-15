import Image from "next/image";
import { Expand } from "lucide-react";
import { cx } from "@/lib/cx";
import styles from "./gallery-card.module.css";

/**
 * Before/after case tile (a <button> that opens the lightbox).
 * Hover: photo zooms & straightens, a shutter of colour wipes up, caption slides,
 * the expand icon morphs into a filled square. The cursor follower turns into a "+" disc.
 */
export function GalleryCard({
  image,
  title,
  category,
  onOpen,
  rail = false,
  priority,
  eager,
  sizes,
}: {
  image: string;
  title: string;
  category: string | null;
  onOpen: () => void;
  rail?: boolean;
  priority?: boolean;
  eager?: boolean;
  sizes: string;
}) {
  return (
    <button type="button" onClick={onOpen} className={cx(styles.card, rail && styles.rail)} data-cursor="view" data-tilt="4" data-fx={rail ? "touch" : "view"}>
      <span className={styles.frame}>
        <Image
          src={image}
          alt={title}
          width={900}
          height={1100}
          priority={priority}
          loading={eager ? "eager" : undefined}
          sizes={sizes}
          className={styles.img}
        />
      </span>
      <span className={styles.shade} aria-hidden />
      <span className={styles.caption}>
        <span>
          {category && <span className={styles.category}>{category}</span>}
          <span className={styles.title}>{title}</span>
        </span>
        <span className={styles.expand} aria-hidden>
          <Expand />
        </span>
      </span>
    </button>
  );
}
