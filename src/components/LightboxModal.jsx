import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { fadeIn } from '../motion/variants'

function LightboxModal({ images, currentIndex, onClose, onNavigate }) {
  const reduceMotion = useReducedMotion()
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEffect(() => {
    if (currentIndex === null) return undefined

    previousFocusRef.current = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onNavigate(1)
      if (event.key === 'ArrowLeft') onNavigate(-1)

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])')
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      if (previousFocusRef.current && previousFocusRef.current.focus) {
        previousFocusRef.current.focus()
      }
    }
  }, [currentIndex, onClose, onNavigate])

  return (
    <AnimatePresence>
      {currentIndex !== null ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={onClose}
          variants={fadeIn(reduceMotion)}
          initial="hidden"
          animate="show"
          exit="hidden"
          aria-modal="true"
          role="dialog"
        >
          <motion.div
            className="relative w-full max-w-5xl"
            ref={dialogRef}
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.99 }}
          >
            <button
              type="button"
              ref={closeRef}
              onClick={onClose}
              className="absolute right-3 top-3 z-10 rounded-full border border-white/30 bg-black/55 px-3 py-2 text-sm text-white"
              aria-label="Close image viewer"
            >
              X
            </button>
            <motion.img
              key={images[currentIndex].id}
              src={images[currentIndex].image}
              alt={images[currentIndex].title}
              className="max-h-[78vh] w-full rounded-2xl object-cover"
              layoutId={`portfolio-${images[currentIndex].id}`}
              drag={reduceMotion ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -90) onNavigate(1)
                if (info.offset.x > 90) onNavigate(-1)
              }}
            />
            <div className="mt-4 flex items-center justify-between text-sm text-[#F6F1E7]">
              <div>
                <p className="font-semibold">{images[currentIndex].title}</p>
              </div>
              <p className="text-[#D8C3A5]">{currentIndex + 1} / {images.length}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/55 px-3 py-2 text-sm text-white"
              aria-label="Previous image"
            >
              {'<'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate(1)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/55 px-3 py-2 text-sm text-white"
              aria-label="Next image"
            >
              {'>'}
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default LightboxModal
