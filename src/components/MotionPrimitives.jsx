import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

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
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 20 });
  const y = useTransform(smooth, [0, 1], [0, -80]);

  return (
    <div ref={ref}>
      <motion.div style={{ y: reduce ? 0 : y }}>{children}</motion.div>
    </div>
  );
}

/**
 * One-shot spring reveal for project cards.
 * Keeps body text still per the build plan.
 */
export function Reveal({ children, delay = 0 }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 18,
        delay: reduce ? 0 : delay,
      }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}
