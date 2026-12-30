import type { TargetAndTransition, Transition, Variants } from 'motion/react';

export const SPRING_SMOOTH: Transition = {
  type: 'spring',
  stiffness: 360,
  damping: 28,
  mass: 0.9,
};

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 460,
  damping: 30,
  mass: 0.75,
};

export const REDUCED_FADE: Transition = {
  duration: 0.12,
  ease: [0.2, 0, 0, 1],
};

export function getCardEntranceVariants(shouldReduceMotion: boolean): Variants {
  if (shouldReduceMotion) {
    return {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: REDUCED_FADE,
      },
    };
  }

  return {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        ...SPRING_SMOOTH,
        delay: index * 0.06,
      },
    }),
  };
}

export interface GestureProps {
  whileHover: TargetAndTransition;
  whileTap: TargetAndTransition;
}

export function getCardGestureProps(shouldReduceMotion: boolean): GestureProps {
  if (shouldReduceMotion) {
    return {
      whileHover: { opacity: 0.98, transition: REDUCED_FADE },
      whileTap: { opacity: 0.92, transition: { duration: 0.08 } },
    };
  }

  return {
    whileHover: { y: -6, scale: 1.015, transition: SPRING_SNAPPY },
    whileTap: { scale: 0.98, y: -1, transition: { duration: 0.1 } },
  };
}

export function getButtonGestureProps(shouldReduceMotion: boolean): GestureProps {
  if (shouldReduceMotion) {
    return {
      whileHover: { opacity: 0.94, transition: { duration: 0.08 } },
      whileTap: { opacity: 0.85, transition: { duration: 0.06 } },
    };
  }

  return {
    whileHover: { scale: 1.03, transition: SPRING_SNAPPY },
    whileTap: { scale: 0.94, transition: { duration: 0.08 } },
  };
}

export function getBackdropVariants(shouldReduceMotion: boolean): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: shouldReduceMotion ? REDUCED_FADE : { duration: 0.2 },
    },
    exit: {
      opacity: 0,
      transition: shouldReduceMotion ? { duration: 0.1 } : { duration: 0.16 },
    },
  };
}

export function getModalVariants(shouldReduceMotion: boolean): Variants {
  if (shouldReduceMotion) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: REDUCED_FADE },
      exit: { opacity: 0, transition: { duration: 0.1 } },
    };
  }

  return {
    hidden: { opacity: 0, y: 24, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: SPRING_SMOOTH,
    },
    exit: {
      opacity: 0,
      y: 14,
      scale: 0.97,
      transition: {
        duration: 0.16,
        ease: [0.4, 0, 1, 1],
      },
    },
  };
}
