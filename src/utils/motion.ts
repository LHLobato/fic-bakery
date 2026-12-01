import type { Transition, Variants } from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const SPRING_TACTILE: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 28,
};

export const SPRING_SOFT: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE_EDITORIAL,
    },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: EASE_EDITORIAL,
    },
  },
};

export const shakeError: Variants = {
  idle: { x: 0 },
  shake: {
    x: [0, -6, 6, -4, 4, 0],
    transition: { duration: 0.35, ease: 'easeInOut' },
  },
};
