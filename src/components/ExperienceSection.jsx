import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { useMotionPreferences } from '../motion/motionConfig'
import { fadeUp, stagger, viewportOnce } from '../motion/variants'

const steps = [
  { title: 'Consultation', copy: 'We begin by listening. Your vision, your priorities, the moments you care about most. Together we create a plan that feels effortless.' },
  { title: 'Shoot Day', copy: 'Calm direction when needed. Invisible when it matters. We help you feel comfortable so your photographs never look forced.' },
  { title: 'Delivery', copy: 'Your gallery is carefully curated and refined. Clean edits, cinematic tones, and images ready to share, print, and treasure.' },
]

function ExperienceSection() {
  const { reduced } = useMotionPreferences()

  return (
    <section id="about" className="section-space bg-[#111111]">
      <div className="section-shell">
        <SectionHeading
          label="Experience"
          title="A Process Designed To Keep You Present"
          copy="Your celebration should never feel like a production. It should feel like your day."
        />

        <motion.div className="grid gap-6 md:grid-cols-3" variants={stagger(reduced)} initial="hidden" whileInView="show" viewport={viewportOnce}>
          {steps.map((step, index) => (
            <motion.article key={step.title} className="card-panel p-8" variants={fadeUp(reduced)}>
              <div className="mb-5 h-px w-16 bg-gradient-to-r from-[#D8C3A5] to-transparent" />
              <p className="text-xs uppercase tracking-[0.2em] text-[#D8C3A5]">0{index + 1}</p>
              <h3 className="mt-5 font-serif-display text-3xl text-[#F6F1E7]">{step.title}</h3>
              <p className="mt-5 text-[15px] leading-7 text-[#F6F1E7]/74">{step.copy}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ExperienceSection
