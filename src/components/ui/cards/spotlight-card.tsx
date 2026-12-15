import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./spotlight-card.module.css";

export type CardTone = "light" | "dark" | "glass";

/**
 * Base card surface. A glow follows the cursor inside the card and lights the
 * border where the cursor is; the card lifts (and tilts in 3D when `tilt`).
 * On phones: press feedback + a soft ambient glow instead.
 * Becomes a Next <Link> when `href` is given.
 */
export function SpotlightCard({
  href,
  tone = "light",
  tilt = 0,
  lift = true,
  fx = "view",
  className,
  children,
  ...rest
}: {
  href?: string;
  tone?: CardTone;
  /** Max tilt in degrees (0 = off). */
  tilt?: number;
  lift?: boolean;
  /** Touch screens: "view" = also lights up while centred on screen; "touch" = only while touched. */
  fx?: "view" | "touch" | false;
  className?: string;
  children: ReactNode;
} & Record<`data-${string}`, string | undefined>) {
  const props = {
    className: cx(styles.card, styles[tone], lift && styles.lift, tilt > 0 && styles.tilt, href && styles.interactive, className),
    "data-spotlight": "",
    ...(fx ? { "data-fx": fx } : {}),
    ...(tilt > 0 ? { "data-tilt": String(tilt) } : {}),
    ...rest,
  };
  const inner = (
    <>
      <span className={styles.glow} aria-hidden />
      <span className={styles.border} aria-hidden />
      {children}
    </>
  );
  return href ? (
    <Link href={href} {...props}>
      {inner}
    </Link>
  ) : (
    <div {...props}>{inner}</div>
  );
}
