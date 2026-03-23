import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, headingReveal, viewportOnce } from '../motion/variants'

function SectionHeading({ label, title, copy, align = 'left', tone = 'light' }) {
  const reducedMotion = useReducedMotion()
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start'
  const labelClass = tone === 'dark' ? 'text-[#8E6E48]' : 'text-[#D8C3A5]/90'
  const titleClass = tone === 'dark' ? 'text-[#0B0B0B]' : 'text-[#F6F1E7]'
  const copyClass = tone === 'dark' ? 'text-[#0B0B0B]/70' : 'text-[#F6F1E7]/70'

  return (
    <motion.div
      className={`mb-14 flex max-w-[68ch] flex-col ${alignClass}`}
      variants={fadeUp(reducedMotion)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      <motion.p className={`section-label ${labelClass}`} variants={fadeUp(reducedMotion)}>
        {label}
      </motion.p>
      <motion.h2 className={`section-title mt-4 ${titleClass}`} variants={headingReveal(reducedMotion, 0.04)}>
        {title}
      </motion.h2>
      {copy ? (
        <motion.p className={`section-copy ${copyClass}`} variants={fadeUp(reducedMotion, 0.1)}>
          {copy}
        </motion.p>
      ) : null}
    </motion.div>
  )
}

export default SectionHeading
