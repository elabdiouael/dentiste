import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./floating-chip.module.css";

type Tone = "glass" | "dark";

/**
 * Small floating badge over imagery (hero). Bobs gently; hover pops it forward,
 * wiggles the icon and lights its edge. Pass `href` to make it a link.
 */
export function FloatingChip({
  icon,
  label,
  href,
  tone = "glass",
  accent = "brand",
  delay = 0,
  float = true,
  className,
}: {
  icon: ReactNode;
  label: string;
  href?: string;
  tone?: Tone;
  accent?: "brand" | "accent";
  delay?: number;
  float?: boolean;
  className?: string;
}) {
  const cls = cx(styles.chip, styles[tone], styles[accent], float && styles.float, className);
  const style = { "--delay": `${delay}s` } as CSSProperties;
  const inner = (
    <>
      <span className={styles.icon}>{icon}</span>
      <span className={styles.label}>{label}</span>
    </>
  );
  return href ? (
    <Link href={href} className={cls} style={style} data-magnetic="0.2" data-fx="touch">
      {inner}
    </Link>
  ) : (
    <div className={cls} style={style} data-fx="touch">
      {inner}
    </div>
  );
}
