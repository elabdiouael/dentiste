import type { CSSProperties, ReactNode } from "react";
import { cx as cn } from "@/lib/cx";
import styles from "./reveal.module.css";

/** `zoom` never hides the element (no opacity) — use it for the main above-the-fold image so it paints immediately. */
type Effect = "up" | "fade" | "scale" | "blur" | "left" | "right" | "zoom";

/**
 * Entrance animation in pure CSS (no JavaScript, never waits for hydration).
 * - default: plays as the element scrolls into view (scroll-driven animations;
 *   browsers without support simply show the content).
 * - `now`: plays immediately on first paint (above-the-fold content).
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  now = false,
  effect = "up",
  className,
  as: Comp = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  now?: boolean;
  effect?: Effect;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "span";
}) {
  const style = {
    "--reveal-y": `${y}px`,
    "--reveal-delay": `${delay}s`,
    // on scroll, the delay becomes an offset in the scroll range (stagger)
    "--reveal-offset": `${Math.min(delay * 40, 30)}%`,
  } as CSSProperties;
  return (
    <Comp className={cn(now ? styles.now : styles.scroll, styles[effect], className)} style={style}>
      {children}
    </Comp>
  );
}
