import { motion, useScroll, useTransform } from 'framer-motion'
import heroImage from '../hero-section.jpg'
import { easing, useMotionPreferences } from '../motion/motionConfig'
import { imageParallax } from '../motion/variants'

function HeroSection() {
  const { reduced } = useMotionPreferences()
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, imageParallax.input, imageParallax.output)
  const motionScale = reduced ? 0.5 : 1

  const headlineLines = ['Timeless Photography', "for Life's Most Meaningful Moments."]

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: reduced ? 0 : 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8 * motionScale,
        ease: easing,
        delay,
      },
    },
  })

  return (
    <header className="relative min-h-screen overflow-hidden">
      <motion.div
        className="absolute inset-0 will-change-transform"
        initial={{ scale: reduced ? 1 : 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: reduced ? 0.4 : 11.5, ease: easing }}
        style={reduced ? undefined : { y }}
      >
        <img
          src={heroImage}
          alt="Elegant celebration setting"
          className="h-full w-full object-cover"
          loading="eager"
        />
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-[#0B0B0B]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 * motionScale, ease: easing }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(216,195,165,0.2),transparent_45%)]" />
      <motion.div
        className="grain-overlay absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 * motionScale, delay: 0.2 * motionScale, ease: easing }}
      />

      <div className="section-shell relative z-10 flex min-h-screen items-end pb-28 pt-32 sm:pb-32">
        <div className="max-w-[68ch]">
          <motion.p className="section-label mb-5" initial={fadeUp(0.08 * motionScale).initial} animate={fadeUp(0.08 * motionScale).animate}>
            LUMIERE Photography
          </motion.p>

          <h1 className="font-serif-display text-5xl leading-[0.9] text-[#F6F1E7] sm:text-6xl md:text-7xl lg:text-8xl">
            {headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block will-change-transform"
                  initial={{ y: reduced ? '0%' : '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.9 * motionScale,
                    ease: easing,
                    delay: (0.12 * index + 0.12) * motionScale,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p className="mt-8 max-w-[64ch] text-sm leading-relaxed text-[#F6F1E7]/80 sm:text-lg" initial={fadeUp(0.42 * motionScale).initial} animate={fadeUp(0.42 * motionScale).animate}>
            Long after the music fades and the guests go home, what remains are the moments you felt deeply. The
            glance before the vows. The laughter that caught you off guard. The quiet pause during a speech. We are
            there for those moments. Not interrupting them. Preserving them.
          </motion.p>

          <motion.div className="mt-12 flex flex-wrap items-center gap-4" initial={fadeUp(0.56 * motionScale).initial} animate={fadeUp(0.56 * motionScale).animate}>
            <motion.a
              href="#booking"
              className="btn-primary"
              whileHover={{
                scale: reduced ? 1 : 1.02,
                boxShadow: '0 16px 36px rgba(200,169,126,0.28)',
              }}
              transition={{ duration: 0.35 * motionScale, ease: easing }}
            >
              Book Your Celebration
            </motion.a>
            <motion.a
              href="#portfolio"
              className="btn-ghost"
              whileHover={{
                scale: reduced ? 1 : 1.02,
                boxShadow: '0 14px 30px rgba(255,255,255,0.1)',
              }}
              transition={{ duration: 0.35 * motionScale, ease: easing }}
            >
              View Portfolio
            </motion.a>
          </motion.div>
        </div>
      </div>
    </header>
  )
}

export default HeroSection
