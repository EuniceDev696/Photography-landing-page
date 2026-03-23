import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { useMotionPreferences } from '../motion/motionConfig'
import { fadeUp, hoverLift, imageHover, stagger, viewportOnce } from '../motion/variants'

function ServicesSection({ services }) {
  const { reduced } = useMotionPreferences()

  return (
    <section className="section-space bg-[#101010]">
      <div className="section-shell">
        <SectionHeading
          label="Services"
          title="Crafted Coverage for Celebrations and Brands"
          copy="Each offering is designed for elevated storytelling, reliable timelines, and polished outcomes."
        />

        <motion.div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-5" variants={stagger(reduced)} initial="hidden" whileInView="show" viewport={viewportOnce}>
          {services.map((service) => (
            <motion.article key={service.title} variants={fadeUp(reduced)} className="group overflow-hidden rounded-3xl border border-white/10 bg-black/30 shadow-[0_12px_28px_rgba(0,0,0,0.2)]" initial="rest" whileHover="hover">
              <div className="relative h-44 overflow-hidden">
                <motion.img src={service.image} alt={service.title} className="h-full w-full object-cover" loading="lazy" variants={imageHover} initial="rest" whileHover="hover" />
              </div>
              <div className="p-6">
                <h3 className="font-serif-display text-[1.7rem] leading-tight text-[#F6F1E7]">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#F6F1E7]/72">{service.copy}</p>
                <motion.a href="#booking" className="relative mt-6 inline-flex text-xs uppercase tracking-[0.18em] text-[#D8C3A5]" variants={hoverLift} initial="rest" whileHover="hover">
                  Inquire
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#D8C3A5] transition-transform duration-500 group-hover:scale-x-100" />
                </motion.a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ServicesSection
