/**
 * Centralized motion design tokens & reusable variants.
 * GPU-friendly only: animate transform and opacity exclusively.
 */

export const DURATION = {
  fast: 0.16,
  medium: 0.42,
  slow: 0.6,
};

export const EASE = {
  standard: [0.4, 0, 0.2, 1], // Material ease-out for entrances
  exit: [0.4, 0, 1, 1], // Ease-in for exits
};

export const SPRING = {
  snappy: { type: "spring", stiffness: 320, damping: 28 },
  gentle: { type: "spring", stiffness: 120, damping: 18 },
  parallax: { stiffness: 120, damping: 20 },
  modal: { type: "spring", stiffness: 280, damping: 26 },
};

export const VIEWPORT = {
  once: true,
  amount: 0.12,
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.medium, ease: EASE.standard },
  },
};

export const heroItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.slow, ease: EASE.standard },
  },
};

export const cardReveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: SPRING.gentle,
  },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.medium, ease: EASE.standard },
  },
};

export const chipPop = {
  hidden: { opacity: 0, y: 10, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.28, ease: EASE.standard },
  },
};

export function staggerContainer(staggerChildren = 0.08, delayChildren = 0) {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

export const shakeAnimation = {
  x: [0, -6, 6, -4, 4, 0],
  transition: { duration: 0.36, ease: EASE.standard },
};
