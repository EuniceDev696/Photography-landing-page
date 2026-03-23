import { useEffect, useMemo, useState } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { useMotionPreferences } from '../motion/motionConfig'
import { fadeIn, fadeUp, viewportOnce } from '../motion/variants'

const INTERVAL_MS = 5500

function TestimonialsSection({ testimonials }) {
  const { reduced } = useMotionPreferences()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const progress = useMotionValue(0)
  const progressScale = useTransform(progress, [0, 100], [0, 1])

  useEffect(() => {
    if (reduced || paused) return undefined

    const current = progress.get()
    const remainingDuration = Math.max(((100 - current) / 100) * INTERVAL_MS, 180)

    const controls = animate(progress, 100, {
      duration: remainingDuration / 1000,
      ease: 'linear',
      onComplete: () => {
        progress.set(0)
        setActive((prev) => (prev + 1) % testimonials.length)
      },
    })

    return () => controls.stop()
  }, [active, paused, progress, reduced, testimonials.length])

  useEffect(() => {
    progress.set(0)
  }, [active, progress])

  const activeTestimonial = useMemo(() => testimonials[active], [active, testimonials])

  return (
    <section className="section-space bg-[#141414]">
      <div className="section-shell">
        <SectionHeading
          label="Testimonials"
          title="Loved by Couples, Families, and Brands"
          copy="Consistent, premium outcomes that clients trust for once-in-a-lifetime moments and high-visibility events."
        />

        <motion.div className="card-panel overflow-hidden p-10 sm:p-12" variants={fadeUp(reduced)} initial="hidden" whileInView="show" viewport={viewportOnce} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <motion.div className="mb-8 h-px w-24 origin-left bg-gradient-to-r from-[#D8C3A5] to-transparent" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={viewportOnce} transition={{ duration: reduced ? 0.25 : 0.9, ease: [0.16, 1, 0.3, 1] }} />

          <motion.p key={activeTestimonial.quote} variants={fadeIn(reduced)} initial="hidden" animate="show" className="max-w-[46ch] font-serif-display text-4xl leading-[1.08] text-[#F6F1E7] sm:text-5xl">
            “{activeTestimonial.quote}”
          </motion.p>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#F6F1E7]">{activeTestimonial.name}</p>
              <p className="text-xs uppercase tracking-[0.18em] text-[#D8C3A5]">{activeTestimonial.role}</p>
            </div>
            <div className="flex items-center gap-2">
              {testimonials.map((item, index) => (
                <button type="button" key={item.name} onClick={() => setActive(index)} className={`h-2 rounded-full transition ${index === active ? 'w-8 bg-[#D8C3A5]' : 'w-2 bg-white/30'}`} aria-label={`Show testimonial ${index + 1}`} />
              ))}
            </div>
          </div>

          {!reduced ? (
            <div className="mt-7 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full origin-left rounded-full bg-[#D8C3A5]" style={{ scaleX: progressScale }} />
            </div>
          ) : null}
        </motion.div>
      </div>
    </section>
  )
}

export default TestimonialsSection
