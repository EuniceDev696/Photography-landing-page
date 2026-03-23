import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { useMotionPreferences } from '../motion/motionConfig'
import { fadeUp, hoverLift, stagger, viewportOnce } from '../motion/variants'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  eventType: '',
  eventDate: '',
  message: '',
}

function BookingSection() {
  const { reduced } = useMotionPreferences()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const trustChips = useMemo(() => ['Fast delivery', 'Premium retouching', 'Private gallery'], [])

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Please enter a valid email.'
    if (!form.phone.trim()) nextErrors.phone = 'Please enter your phone number.'
    if (!form.eventType) nextErrors.eventType = 'Select an event type.'
    if (!form.eventDate) nextErrors.eventDate = 'Select an event date.'
    if (form.message.trim().length < 12) nextErrors.message = 'Please share at least 12 characters.'
    return nextErrors
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return

    setSubmitted(true)
    setForm(initialForm)
    window.setTimeout(() => setSubmitted(false), 4200)
  }

  const fieldClass = 'w-full rounded-xl border border-[#D8C3A5]/35 bg-white px-4 py-4 text-sm text-[#0B0B0B] placeholder:text-black/35 transition focus:border-[#C8A97E] focus:ring-2 focus:ring-[#D8C3A5]/45'

  return (
    <section id="booking" className="section-space bg-[#F6F1E7] text-[#0B0B0B]">
      <div className="section-shell">
        <SectionHeading label="Booking" title="Secure Your Date" copy="We respond within 24 hours • Limited dates each month" tone="dark" />

        <motion.div className="mx-auto max-w-3xl rounded-[40px] border border-[#D8C3A5]/60 bg-[#FFFDF8] p-8 shadow-[0_24px_70px_rgba(11,11,11,0.12)] sm:p-12" variants={fadeUp(reduced)} initial="hidden" whileInView="show" viewport={viewportOnce}>
          <motion.form className="space-y-6" onSubmit={handleSubmit} noValidate variants={stagger(reduced)} initial="hidden" whileInView="show" viewport={viewportOnce}>
            <motion.div className="grid gap-5 sm:grid-cols-2" variants={fadeUp(reduced)}>
              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-black/60" htmlFor="name">Name</label>
                <input id="name" name="name" value={form.name} onChange={handleChange} className={fieldClass} placeholder="Your full name" />
                {errors.name ? <p className="mt-1 text-xs text-red-700">{errors.name}</p> : null}
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-black/60" htmlFor="email">Email</label>
                <input id="email" name="email" value={form.email} onChange={handleChange} className={fieldClass} placeholder="you@email.com" />
                {errors.email ? <p className="mt-1 text-xs text-red-700">{errors.email}</p> : null}
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-black/60" htmlFor="phone">Phone</label>
                <input id="phone" name="phone" value={form.phone} onChange={handleChange} className={fieldClass} placeholder="(555) 123-4567" />
                {errors.phone ? <p className="mt-1 text-xs text-red-700">{errors.phone}</p> : null}
              </div>

              <div>
                <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-black/60" htmlFor="eventType">Event Type</label>
                <select id="eventType" name="eventType" value={form.eventType} onChange={handleChange} className={fieldClass}>
                  <option value="">Select event type</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Graduation">Graduation</option>
                  <option value="Family">Family Session</option>
                  <option value="Corporate">Corporate Event</option>
                </select>
                {errors.eventType ? <p className="mt-1 text-xs text-red-700">{errors.eventType}</p> : null}
              </div>
            </motion.div>

            <motion.div variants={fadeUp(reduced)}>
              <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-black/60" htmlFor="eventDate">Event Date</label>
              <input id="eventDate" name="eventDate" value={form.eventDate} onChange={handleChange} type="date" className={fieldClass} />
              {errors.eventDate ? <p className="mt-1 text-xs text-red-700">{errors.eventDate}</p> : null}
            </motion.div>

            <motion.div variants={fadeUp(reduced)}>
              <label className="mb-2 block text-xs uppercase tracking-[0.14em] text-black/60" htmlFor="message">Message</label>
              <textarea id="message" name="message" value={form.message} onChange={handleChange} className={`${fieldClass} min-h-[132px] resize-y`} placeholder="Tell us about your celebration..." />
              {errors.message ? <p className="mt-1 text-xs text-red-700">{errors.message}</p> : null}
            </motion.div>

            <motion.div className="flex flex-wrap gap-2 pb-2" variants={stagger(reduced)} initial="hidden" whileInView="show" viewport={viewportOnce}>
              {trustChips.map((chip) => (
                <motion.span key={chip} className="rounded-full border border-[#D8C3A5]/70 px-3 py-1 text-xs uppercase tracking-[0.14em] text-black/70" variants={fadeUp(reduced)}>{chip}</motion.span>
              ))}
            </motion.div>

            <motion.button type="submit" className="btn-primary w-full sm:w-auto hover:shadow-[0_14px_34px_rgba(200,169,126,0.35)]" variants={hoverLift} initial="rest" whileHover="hover">
              Secure Your Date
            </motion.button>
          </motion.form>
        </motion.div>
      </div>

      <AnimatePresence>
        {submitted ? (
          <motion.div className="fixed bottom-6 right-6 z-50 rounded-xl border border-[#C8A97E] bg-[#0B0B0B] px-5 py-4 text-sm text-[#F6F1E7] shadow-lg" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}>
            Inquiry sent. We&apos;ll reply within 24 hours.
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}

export default BookingSection
