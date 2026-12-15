import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ServiceIcon } from "@/components/site/icons";
import styles from "./mini-service-card.module.css";

/** Compact service link (“other services”). Hover: dark fill sweeps in, icon spins, arrow shoots out and back. */
export function MiniServiceCard({ href, icon, title }: { href: string; icon: string; title: string }) {
  return (
    <Link href={href} className={styles.card} data-fx="view">
      <span className={styles.icon}>
        <ServiceIcon name={icon} />
      </span>
      <span className={styles.title}>{title}</span>
      <span className={styles.arrow} aria-hidden>
        <ArrowUpRight />
        <ArrowUpRight />
      </span>
    </Link>
  );
}
