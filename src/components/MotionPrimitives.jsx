import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { SPRING, VIEWPORT } from "../lib/motion";

/**
 * GPU-accelerated reading progress bar pinned under the sticky header.
 */
export function ScrollProgressBar() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none h-[3px] origin-left bg-lilac"
    />
  );
}

/**
 * Scroll-linked spring parallax wrapper for the hero avatar area.
 * Keeps scroll motion on this outer wrapper so cursor drift on inner
 * .float shapes never overwrites it.
 */
export function HeroParallax({ children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, SPRING.parallax);
  const y = useTransform(smooth, [0, 1], [0, -80]);

  return (
    <div ref={ref}>
      <motion.div style={{ y: reduce ? 0 : y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Subtle decorative parallax layer for the hero paper grid backdrop.
 */
export function HeroBackdropParallax({ children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, SPRING.parallax);
  const y = useTransform(smooth, [0, 1], [0, 48]);

  return (
    <div ref={ref} className="relative overflow-hidden">
      <motion.div
        aria-hidden="true"
        style={{ y: reduce ? 0 : y }}
        className="hero-grid-bg pointer-events-none absolute -inset-y-12 inset-x-0"
      />
      <div className="relative">{children}</div>
    </div>
  );
}

/**
 * One-shot spring reveal for sections/cards on scroll.
 */
export function Reveal({ children, delay = 0, className = "h-full" }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{
        ...SPRING.gentle,
        delay: reduce ? 0 : delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
