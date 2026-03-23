import { motion } from 'framer-motion'
import { useMotionPreferences } from '../motion/motionConfig'
import { fadeUp, stagger, viewportOnce } from '../motion/variants'

function Footer() {
  const { reduced } = useMotionPreferences()

  return (
    <footer className="border-t border-white/10 bg-[#080808] py-14">
      <motion.div className="section-shell grid gap-10 md:grid-cols-3" variants={stagger(reduced)} initial="hidden" whileInView="show" viewport={viewportOnce}>
        <motion.div variants={fadeUp(reduced)}>
          <p className="font-serif-display text-3xl text-[#F6F1E7]">LUMIERE</p>
          <p className="mt-3 max-w-xs text-sm text-[#F6F1E7]/65">Solo photography crafted for life&apos;s most meaningful moments.</p>
        </motion.div>

        <motion.nav className="space-y-2 text-sm text-[#F6F1E7]/75" variants={fadeUp(reduced)}>
          <p className="text-xs uppercase tracking-[0.16em] text-[#D8C3A5]">Navigate</p>
          <a className="block hover:text-[#F6F1E7]" href="#portfolio">Portfolio</a>
          <a className="block hover:text-[#F6F1E7]" href="#booking">Booking</a>
          <a className="block hover:text-[#F6F1E7]" href="#about">About</a>
        </motion.nav>

        <motion.div className="text-sm text-[#F6F1E7]/75" variants={fadeUp(reduced)}>
          <p className="text-xs uppercase tracking-[0.16em] text-[#D8C3A5]">Connect</p>
          <div className="mt-3 flex items-center gap-3">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer noopener" aria-label="Instagram" className="rounded-full border border-white/20 p-2 hover:border-[#D8C3A5]">IG</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer noopener" aria-label="Facebook" className="rounded-full border border-white/20 p-2 hover:border-[#D8C3A5]">FB</a>
            <a href="https://www.youtube.com/" target="_blank" rel="noreferrer noopener" aria-label="YouTube" className="rounded-full border border-white/20 p-2 hover:border-[#D8C3A5]">YT</a>
          </div>
          <p className="mt-5 text-xs text-[#F6F1E7]/50">© 2026 LUMIERE Photography. All rights reserved.</p>
        </motion.div>
      </motion.div>
    </footer>
  )
}

export default Footer
