"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cx } from "@/lib/cx";
import styles from "./mobile-menu.module.css";

/**
 * Full-screen mobile menu. Opens with a circular reveal from the menu button
 * (top corner), then the links cascade in. Always mounted so it can animate out.
 */
export function MobileMenu({
  open,
  links,
  activeHref,
  footer,
}: {
  open: boolean;
  links: { href: string; label: string }[];
  activeHref?: string;
  footer: ReactNode;
}) {
  return (
    <div className={cx(styles.overlay, open && styles.open)} aria-hidden={!open} inert={!open}>
      <span className={styles.orb} aria-hidden />
      <nav className={styles.nav}>
        {links.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            className={cx(styles.link, l.href === activeHref && styles.active)}
            style={{ "--i": i } as CSSProperties}
          >
            <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            <span className={styles.label}>{l.label}</span>
            <ArrowUpRight className={styles.arrow} />
          </Link>
        ))}
      </nav>
      <div className={styles.footer} style={{ "--i": links.length } as CSSProperties}>
        {footer}
      </div>
    </div>
  );
}
