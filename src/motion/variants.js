import { easing, prefersReducedMotion } from './motionConfig'

export const viewportOnce = { once: true, amount: 0.25 }

export const fadeUp = (reduced = false, delay = 0) => ({
  hidden: { opacity: 0, y: reduced ? 0 : 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: prefersReducedMotion(reduced, 0.9),
      ease: easing,
      delay,
    },
  },
})

export const fadeIn = (reduced = false, delay = 0) => ({
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      duration: prefersReducedMotion(reduced, 0.9),
      ease: easing,
      delay,
    },
  },
})

export const stagger = (reduced = false, delayChildren = 0.06) => ({
  hidden: {},
  show: {
    transition: reduced
      ? { staggerChildren: 0, delayChildren: 0 }
      : { staggerChildren: 0.1, delayChildren },
  },
})

export const headingReveal = (reduced = false, delay = 0) => ({
  hidden: {
    opacity: 0,
    clipPath: reduced ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
  },
  show: {
    opacity: 1,
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: {
      duration: prefersReducedMotion(reduced, 1.05, 0.25),
      ease: easing,
      delay,
    },
  },
})

export const hoverLift = {
  rest: {
    scale: 1,
    y: 0,
    boxShadow: '0 10px 26px rgba(0,0,0,0)',
    transition: { duration: 0.7, ease: easing },
  },
  hover: {
    scale: 1.02,
    y: -2,
    boxShadow: '0 18px 36px rgba(0,0,0,0.2)',
    transition: { duration: 0.7, ease: easing },
  },
}

export const imageHover = {
  rest: { scale: 1, transition: { duration: 0.9, ease: easing } },
  hover: { scale: 1.03, transition: { duration: 0.9, ease: easing } },
}

export const underlineSlide = {
  layoutTransition: { duration: 0.75, ease: easing },
}

export const imageParallax = {
  input: [0, 1],
  output: [0, -20],
}

export const softPulse = (reduced = false) => ({
  animate: reduced
    ? { opacity: 0.2 }
    : {
        opacity: [0.16, 0.3, 0.22],
        transition: {
          duration: 6.5,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: easing,
        },
      },
})
