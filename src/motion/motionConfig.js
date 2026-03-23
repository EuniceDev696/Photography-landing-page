import { useReducedMotion } from 'framer-motion'

export const easing = [0.16, 1, 0.3, 1]

export const durations = {
  fast: 0.7,
  base: 0.9,
  slow: 1.1,
  hero: 11,
}

export const prefersReducedMotion = (reduced, value, reducedValue = 0.2) => (reduced ? reducedValue : value)

export const useMotionPreferences = () => {
  const reduced = useReducedMotion()

  return {
    reduced,
    duration: {
      fast: prefersReducedMotion(reduced, durations.fast),
      base: prefersReducedMotion(reduced, durations.base),
      slow: prefersReducedMotion(reduced, durations.slow),
      hero: prefersReducedMotion(reduced, durations.hero, 0.4),
    },
  }
}
