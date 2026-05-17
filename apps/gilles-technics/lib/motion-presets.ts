/** Shared motion tokens for Gilles Technics landing animations. */
export const motionEase = [0.22, 1, 0.36, 1] as const
export const motionEaseOut = [0.16, 1, 0.3, 1] as const

export const motionDuration = {
  fast: 0.4,
  base: 0.55,
  slow: 0.75,
  hero: 0.9,
} as const

export const motionOffset = {
  subtle: 12,
  section: 28,
  hero: 36,
} as const

export const motionViewport = {
  once: true,
  amount: 0.15,
  margin: "0px 0px -10% 0px",
} as const

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
} as const

export const staggerContainerFast = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
} as const

export const fadeUpItem = {
  hidden: { opacity: 0, y: motionOffset.subtle, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: motionDuration.base, ease: motionEase },
  },
} as const

export const fadeUpItemReduced = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: motionDuration.fast, ease: motionEase },
  },
} as const

export const scaleInItem = {
  hidden: { opacity: 0, scale: 0.96, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: motionDuration.slow, ease: motionEaseOut },
  },
} as const

export const heroItem = {
  hidden: { opacity: 0, y: motionOffset.hero, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: motionDuration.hero, ease: motionEaseOut },
  },
} as const
