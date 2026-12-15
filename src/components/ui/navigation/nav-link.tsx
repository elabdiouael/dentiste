"use client";

import Link from "next/link";
import { cx } from "@/lib/cx";
import styles from "./nav-link.module.css";

/** Header link: a pill grows behind it on hover; the text rolls up and is replaced by a copy from below. */
export function NavLink({ href, active, children }: { href: string; active: boolean; children: string }) {
  return (
    <Link href={href} className={cx(styles.link, active && styles.active)} aria-current={active ? "page" : undefined}>
      <span className={styles.roll} data-text={children}>
        <span>{children}</span>
      </span>
    </Link>
  );
}
