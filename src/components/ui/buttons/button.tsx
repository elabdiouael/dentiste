import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cx as cn } from "@/lib/cx";
import styles from "./button.module.css";

type Variant = "primary" | "dark" | "light" | "outline" | "outline-invert" | "whatsapp";
type Size = "sm" | "md" | "lg";

type Common = {
  variant?: Variant;
  size?: Size;
  /** Leading icon. */
  icon?: ReactNode;
  /** Trailing ↗ arrow that slides out and back in on hover. */
  arrow?: boolean;
  /** Button leans toward the cursor (desktop). */
  magnetic?: boolean;
  block?: boolean;
  className?: string;
  children: ReactNode;
};

type AsLink = Common & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href" | "className" | "children">;
type AsButton = Common & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

/**
 * The site's call-to-action. Renders a Next <Link> for internal paths, an <a> for
 * tel:/mailto:/http(s) links, otherwise a <button>.
 * Hover: colour wipe from below + light sweep + arrow swap. Press: squish.
 */
export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", icon, arrow, magnetic, block, className, children, ...rest } = props;
  const cls = cn(styles.btn, styles[variant], styles[size], block && styles.block, className);
  const inner = (
    <>
      <span className={styles.fill} aria-hidden />
      {icon && <span className={styles.icon}>{icon}</span>}
      <span className={styles.label}>{children}</span>
      {arrow && (
        <span className={styles.arrow} aria-hidden>
          <ArrowUpRight className={styles.arrowA} />
          <ArrowUpRight className={styles.arrowB} />
        </span>
      )}
    </>
  );
  const mag = { "data-fx": "touch", ...(magnetic ? { "data-magnetic": "0.25" } : {}) };

  if (props.href !== undefined) {
    const { href, external, ...anchor } = rest as Omit<AsLink, keyof Common>;
    const isExternal = external || /^(https?:|tel:|mailto:)/.test(href);
    if (isExternal) {
      return (
        <a href={href} className={cls} {...mag} {...anchor}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...mag} {...anchor}>
        {inner}
      </Link>
    );
  }
  const { type = "button", ...button } = rest as Omit<AsButton, keyof Common>;
  return (
    <button type={type} className={cls} {...mag} {...button}>
      {inner}
    </button>
  );
}
