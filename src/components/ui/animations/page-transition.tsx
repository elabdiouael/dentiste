import type { ReactNode } from "react";
import styles from "./page-transition.module.css";

/**
 * Soft fade between pages (used by app/[lang]/template.tsx, which remounts on every navigation).
 * Opacity only, on purpose: a transform or filter here would break `position: fixed`
 * children such as the gallery lightbox.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return <div className={styles.page}>{children}</div>;
}
