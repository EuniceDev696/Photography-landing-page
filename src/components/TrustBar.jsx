import { motion } from 'framer-motion'
import { useMotionPreferences } from '../motion/motionConfig'
import { fadeUp, stagger, viewportOnce } from '../motion/variants'

const highlights = ['Weddings', 'Portraits', 'Celebrations', 'Family Sessions', 'Brand Events']

function TrustBar() {
  const { reduced } = useMotionPreferences()

  return (
    <section className="border-y border-white/10 bg-[#101010] py-7">
      <motion.div
        className="section-shell flex flex-wrap items-center gap-x-8 gap-y-4"
        variants={fadeUp(reduced)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <p className="text-sm font-medium text-[#F6F1E7]">Now booking select sessions and events</p>
        <p className="text-sm text-[#D8C3A5]">Personal direction, timeless delivery</p>
        <div className="h-4 w-px bg-white/20" />
        <motion.div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.2em] text-[#F6F1E7]/70" variants={stagger(reduced)} initial="hidden" whileInView="show" viewport={viewportOnce}>
          {highlights.map((item) => (
            <motion.span key={item} variants={fadeUp(reduced)}>{item}</motion.span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default TrustBar
