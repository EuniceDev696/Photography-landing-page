import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import LightboxModal from './LightboxModal'
import SectionHeading from './SectionHeading'
import { useMotionPreferences } from '../motion/motionConfig'
import { fadeIn, fadeUp, hoverLift, imageHover, stagger, underlineSlide, viewportOnce } from '../motion/variants'

const categories = ['Weddings', 'Portraits', 'Celebrations', 'Corporate', 'Motherhood', 'Family Legacy']

function PortfolioSection({ items }) {
  const { reduced } = useMotionPreferences()
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const activeCategoryIndex = categories.indexOf(activeCategory)

  const filteredItems = useMemo(() => items.filter((item) => item.category === activeCategory), [activeCategory, items])

  const openLightbox = (id) => {
    const index = filteredItems.findIndex((item) => item.id === id)
    if (index >= 0) setLightboxIndex(index)
  }

  return (
    <section id="portfolio" className="section-space bg-[#0C0C0C]">
      <div className="section-shell">
        <SectionHeading
          label="Portfolio"
          title="Celebration Highlights"
          copy="Every celebration has a pulse, The anticipation before the ceremony, The joy when doors open, The embrace that lingers a little longer than expected. We photograph what it felt like to be there."
        />

        <motion.div
          className="mb-14 flex flex-wrap gap-2 border-b border-white/10"
          variants={fadeUp(reduced)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          role="tablist"
          aria-label="Portfolio categories"
        >
          {categories.map((category) => {
            const active = category === activeCategory
            return (
              <button
                type="button"
                key={category}
                id={`portfolio-tab-${category.toLowerCase().replace(/\s+/g, '-')}`}
                role="tab"
                aria-selected={active}
                aria-controls="portfolio-panel"
                tabIndex={active ? 0 : -1}
                onClick={() => setActiveCategory(category)}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowRight') {
                    event.preventDefault()
                    setActiveCategory(categories[(activeCategoryIndex + 1) % categories.length])
                  }
                  if (event.key === 'ArrowLeft') {
                    event.preventDefault()
                    setActiveCategory(categories[(activeCategoryIndex - 1 + categories.length) % categories.length])
                  }
                }}
                className="relative px-4 pb-3 pt-2 text-xs uppercase tracking-[0.18em] text-[#F6F1E7]/70 transition hover:text-[#F6F1E7]"
              >
                {category}
                {active ? <motion.span layoutId="categoryUnderline" className="absolute inset-x-3 bottom-0 h-px bg-[#D8C3A5]" transition={underlineSlide.layoutTransition} /> : null}
              </button>
            )
          })}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            id="portfolio-panel"
            role="tabpanel"
            aria-labelledby={`portfolio-tab-${activeCategory.toLowerCase().replace(/\s+/g, '-')}`}
            variants={stagger(reduced)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="grid grid-cols-1 gap-6 md:grid-cols-12 md:grid-rows-2"
          >
            {filteredItems.map((item, index) => {
              const featured = index === 0 || item.title === 'Champagne Exit'
              return (
                <motion.button
                  type="button"
                  key={item.id}
                  layout={!reduced}
                  variants={fadeIn(reduced)}
                  onClick={() => openLightbox(item.id)}
                  className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111111] text-left shadow-[0_12px_32px_rgba(0,0,0,0.24)] ${featured ? 'md:col-span-7 md:row-span-2 min-h-[440px]' : 'md:col-span-5 min-h-[230px]'}`}
                  initial="rest"
                  whileHover="hover"
                >
                  <motion.img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    layoutId={`portfolio-${item.id}`}
                    variants={imageHover}
                    initial="rest"
                    whileHover="hover"
                  />
                </motion.button>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      <LightboxModal
        images={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(direction) =>
          setLightboxIndex((prev) => {
            if (prev === null) return prev
            return (prev + direction + filteredItems.length) % filteredItems.length
          })
        }
      />
    </section>
  )
}

export default PortfolioSection
