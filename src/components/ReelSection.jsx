import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import celebration02 from '../assets/celebrations/celebration-02.jpg'
import corporate01 from '../assets/corporate/corporate-01.jpg'
import family02 from '../assets/family/family-02.jpg'
import portrait04 from '../assets/portraits/portrait-04.jpg'
import wedding03 from '../assets/weddings/wedding-03.jpg'
import SectionHeading from './SectionHeading'
import { useMotionPreferences } from '../motion/motionConfig'
import { fadeIn, hoverLift, viewportOnce } from '../motion/variants'

const reelFrames = [
  { image: wedding03, alt: 'Wedding reel preview' },
  { image: portrait04, alt: 'Portrait reel preview' },
  { image: celebration02, alt: 'Celebration reel preview' },
  { image: corporate01, alt: 'Corporate reel preview' },
  { image: family02, alt: 'Family reel preview' },
]

function ReelSection() {
  const { reduced } = useMotionPreferences()
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const { scrollYProgress } = useScroll()
  const stripY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -14])

  useEffect(() => {
    const closeOnEsc = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEsc)
    return () => window.removeEventListener('keydown', closeOnEsc)
  }, [])

  useEffect(() => {
    if (reduced) return undefined

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % reelFrames.length)
    }, open ? 1600 : 2600)

    return () => window.clearInterval(interval)
  }, [open, reduced])

  return (
    <section className="section-space bg-[#0E0E0E] pt-32 sm:pt-40">
      <div className="section-shell">
        <SectionHeading
          label="Reel"
          title="Cinematic. Emotional. Timeless."
          copy="A quick look at the moments, details, and emotions that define each session, from quiet portraits to lively celebrations."
        />

        <motion.div
          className="group relative overflow-hidden rounded-[34px] border border-white/10 bg-[#080808]"
          variants={fadeIn(reduced)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          style={{ y: stripY }}
        >
          <div className="relative h-[320px] w-full overflow-hidden sm:h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={reelFrames[activeIndex].image}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0.2 : 0.8, ease: 'easeOut' }}
              >
                <motion.img
                  src={reelFrames[activeIndex].image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full scale-110 object-cover object-center blur-2xl"
                  loading="lazy"
                  initial={{ scale: reduced ? 1.08 : 1.12 }}
                  animate={{ scale: reduced ? 1.1 : 1.14 }}
                  exit={{ scale: reduced ? 1.08 : 1.1 }}
                  transition={{ duration: reduced ? 0.2 : 1.2, ease: 'easeOut' }}
                />
                <div className="absolute inset-0 bg-black/35" />
                <motion.div
                  className="absolute inset-0 flex items-center justify-center p-3 sm:p-4"
                  initial={{ scale: reduced ? 1 : 1.02 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: reduced ? 1 : 0.985 }}
                  transition={{ duration: reduced ? 0.2 : 0.8, ease: 'easeOut' }}
                >
                  <img
                    src={reelFrames[activeIndex].image}
                    alt={reelFrames[activeIndex].alt}
                    className="h-full w-auto max-w-full rounded-[18px] object-contain object-center"
                    loading="lazy"
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20" />

          <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#D8C3A5]">Auto-playing photo reel</p>
            </div>

            <motion.button
              type="button"
              onClick={() => setOpen(true)}
              className="shrink-0 rounded-full border border-white/30 bg-black/50 px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#F6F1E7]"
              variants={hoverLift}
              initial="rest"
              whileHover="hover"
            >
              Expand Reel
            </motion.button>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#0F0F0F]"
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`modal-${reelFrames[activeIndex].image}`}
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduced ? 0.2 : 0.7, ease: 'easeOut' }}
                  >
                    <motion.img
                      src={reelFrames[activeIndex].image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full scale-110 object-cover object-center blur-2xl"
                      initial={{ scale: reduced ? 1.08 : 1.12 }}
                      animate={{ scale: reduced ? 1.1 : 1.14 }}
                      exit={{ scale: reduced ? 1.08 : 1.1 }}
                      transition={{ duration: reduced ? 0.2 : 1.1, ease: 'easeOut' }}
                    />
                    <div className="absolute inset-0 bg-black/35" />
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center p-3 sm:p-5"
                      initial={{ scale: reduced ? 1 : 1.01 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: reduced ? 1 : 0.99 }}
                      transition={{ duration: reduced ? 0.2 : 0.7, ease: 'easeOut' }}
                    >
                      <img
                        src={reelFrames[activeIndex].image}
                        alt={reelFrames[activeIndex].alt}
                        className="h-full w-auto max-w-full rounded-[18px] object-contain object-center"
                      />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-4 text-[#F6F1E7]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[#D8C3A5]">Reel Sequence</p>
                    <p className="mt-2 text-sm text-[#F6F1E7]/78">Frame {activeIndex + 1} of {reelFrames.length}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-white/20 bg-black/45 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#F6F1E7]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}

export default ReelSection
