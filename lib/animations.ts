import { Variants } from 'framer-motion'

export const blurSlideUp: Variants = {
  hidden: { opacity: 0, filter: 'blur(12px)', y: 28 },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export const blurSlideUpReduced: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7 } },
}

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
}

export const imageEntrance: Variants = {
  hidden: { scale: 0.92, opacity: 0, filter: 'blur(10px)' },
  visible: {
    scale: 1,
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.65, ease: [0.34, 1.56, 0.64, 1] },
  },
}

export const imageEntranceReduced: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.65 } },
}

export const lineReveal: Variants = {
  hidden: { scaleX: 0, transformOrigin: 'left' },
  visible: {
    scaleX: 1,
    transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
  },
}

export const conditionalElement: Variants = {
  hidden: { opacity: 0, scale: 0.9, filter: 'blur(8px)', y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { duration: 0.3 },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    filter: 'blur(4px)',
    y: -6,
    transition: { duration: 0.2 },
  },
}
