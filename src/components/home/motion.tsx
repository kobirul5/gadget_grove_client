"use client";

import type { ReactNode } from "react";
import {
  MotionConfig,
  motion,
  stagger,
  useReducedMotion,
  type Transition,
  type Variants,
} from "motion/react";

/**
 * Shared Motion easing curves and spring physics for the Gadget Grove homepage.
 */
export const EASE_PREMIUM: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_SMOOTH: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 28,
  mass: 0.8,
};

export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 32,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.14,
} as const;

/**
 * Reusable Motion variants covering every homepage animation pattern.
 */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_PREMIUM },
  },
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.45, ease: EASE_PREMIUM },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: stagger(0.07, { startDelay: 0.04 }),
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: EASE_PREMIUM },
  },
};

export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: EASE_PREMIUM },
  },
};

export const imageRevealVariants: Variants = {
  hidden: {
    opacity: 0.4,
    clipPath: "inset(0 100% 0 0)",
    scale: 1.06,
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0 0% 0 0)",
    scale: 1,
    transition: { duration: 0.72, ease: EASE_PREMIUM },
  },
};

export const cardHoverVariants: Variants = {
  rest: { y: 0 },
  hover: {
    y: -4,
    transition: SPRING_SMOOTH,
  },
};

export const sectionRevealVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_PREMIUM },
  },
};

/**
 * Wraps the homepage in MotionConfig so OS-level reduced motion is always respected.
 */
export function HomeMotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Scroll-triggered section reveal container that triggers once per visit.
 */
export function MotionSectionReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? { opacity: 1 } : "hidden"}
      transition={{ duration: 0.55, delay, ease: EASE_PREMIUM }}
      variants={sectionRevealVariants}
      viewport={VIEWPORT_ONCE}
      whileInView="visible"
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-triggered staggered grid/list container.
 */
export function MotionStaggerContainer({
  children,
  className,
  staggerDelay = 0.065,
  startDelay = 0.04,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  startDelay?: number;
  immediate?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  const variants: Variants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: shouldReduceMotion
          ? 0
          : stagger(staggerDelay, { startDelay }),
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        animate="visible"
        className={className}
        initial={shouldReduceMotion ? "visible" : "hidden"}
        variants={variants}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? "visible" : "hidden"}
      variants={variants}
      viewport={VIEWPORT_ONCE}
      whileInView="visible"
    >
      {children}
    </motion.div>
  );
}

/**
 * Individual staggered child item.
 */
export function MotionStaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={staggerItemVariants}>
      {children}
    </motion.div>
  );
}
