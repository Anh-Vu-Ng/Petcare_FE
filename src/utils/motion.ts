import type { Transition, Variants } from 'framer-motion';

/** Shared Sunlit Clinic & Paw Companion motion tokens. */
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const FAST_EXIT: Transition = { duration: 0.14, ease: 'easeIn' };
export const SOFT_SPRING: Transition = { type: 'spring', stiffness: 380, damping: 30 };

export const collarFlip: Variants = {
  hidden: { opacity: 0, rotateY: -90 },
  visible: { opacity: 1, rotateY: 0, transition: { duration: 0.5, ease: EASE_OUT } },
  exit: { opacity: 0, rotateY: 90, transition: { duration: 0.18, ease: 'easeIn' } },
};

export const fadeSwap: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.18 } },
  exit: { opacity: 0, transition: { duration: 0.14 } },
};
