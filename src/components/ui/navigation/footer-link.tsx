import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./footer-link.module.css";

/** Footer link: an arrow slides in from the side and the label shifts to make room. */
export function FooterLink({ href, children, prefetch }: { href: string; children: React.ReactNode; prefetch?: boolean }) {
  return (
    <Link href={href} className={styles.link} prefetch={prefetch} data-fx="touch">
      <ArrowRight className={styles.arrow} aria-hidden />
      <span className={styles.label}>{children}</span>
    </Link>
  );
}
