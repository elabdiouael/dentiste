import type { CSSProperties, ReactNode } from "react";
import { cx as cn } from "@/lib/cx";
import styles from "./marquee.module.css";

/**
 * Infinite horizontal loop. Children are rendered twice (the copy is hidden from
 * assistive tech) and the track slides by exactly one copy, so the loop is seamless.
 * Pauses on hover and while focused; slows down on touch.
 */
export function Marquee({
  children,
  reverse = false,
  duration = 40,
  gap = "2.5rem",
  fade = true,
  className,
  trackClassName,
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  gap?: string;
  fade?: boolean;
  className?: string;
  trackClassName?: string;
}) {
  const style = { "--duration": `${duration}s`, "--gap": gap } as CSSProperties;
  return (
    <div className={cn(styles.root, fade && styles.fade, reverse && styles.reverse, className)} style={style} dir="ltr">
      <div className={cn(styles.track, trackClassName)}>
        <div className={styles.group}>{children}</div>
        <div className={styles.group} aria-hidden inert>
          {children}
        </div>
      </div>
    </div>
  );
}
