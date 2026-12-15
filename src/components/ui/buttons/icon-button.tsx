import type { ComponentProps, ReactNode } from "react";
import { cx as cn } from "@/lib/cx";
import styles from "./icon-button.module.css";

type Tone = "light" | "dark" | "glass";

/**
 * Round icon-only link (phone, socials…). Hover morphs the circle into a rounded
 * square, fills it with the brand colour and gives the icon a little spin.
 * `label` is required: it becomes the accessible name.
 */
export function IconButton({
  href,
  label,
  tone = "light",
  brand,
  className,
  children,
  ...rest
}: { href: string; label: string; tone?: Tone; brand?: string; className?: string; children: ReactNode } & Omit<
  ComponentProps<"a">,
  "href" | "className" | "children"
>) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      className={cn(styles.btn, styles[tone], className)}
      style={brand ? ({ "--brand": brand } as React.CSSProperties) : undefined}
      data-magnetic="0.4"
      data-fx="touch"
      {...rest}
    >
      <span className={styles.icon}>{children}</span>
    </a>
  );
}
