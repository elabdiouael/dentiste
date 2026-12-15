import styles from "./scroll-progress.module.css";

/** Thin gradient bar at the very top that fills as the page scrolls. Pure CSS (scroll-driven), zero JavaScript. */
export function ScrollProgress() {
  return <div aria-hidden className={styles.bar} />;
}
