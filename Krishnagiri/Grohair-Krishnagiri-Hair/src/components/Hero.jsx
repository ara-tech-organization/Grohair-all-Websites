import { motion } from 'framer-motion'
import { Star, Users, PhoneCall } from 'lucide-react'
import { CLINIC } from '../data/site'
import AppointmentForm from './AppointmentForm'
import './Hero.css'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
}

function Hero({ onCallClick }) {
  return (
    <section id="home" className="hero">
      <div className="hero__glow hero__glow--one" />
      <div className="hero__glow hero__glow--two" />

      <div className="container hero__inner">
        <motion.div
          className="hero__content"
          initial="hidden"
          animate="visible"
        >
          <motion.span custom={0} variants={fadeUp} className="eyebrow">
            <Star size={14} fill="currentColor" strokeWidth={0} />
            Krishnagiri&apos;s Hair &amp; Scalp Specialists
          </motion.span>

          <motion.h1 custom={1} variants={fadeUp}>
            Krishnagiri&apos;s Trusted
            <br />
            Hair Fall Treatment <span>Clinic</span>
          </motion.h1>

          <motion.p custom={2} variants={fadeUp} className="hero__subhead">
            Expert Hair Specialists in Krishnagiri | 4.8★ Google Rated
          </motion.p>

          <motion.p custom={3} variants={fadeUp} className="hero__desc">
            Hair fall, thinning, or bald patches don&apos;t have to be permanent. Get a
            treatment plan designed around your scalp, your hair type, and your goals
            — from Experienced Hair Specialists across Krishnagiri.
          </motion.p>

          <motion.div custom={4} variants={fadeUp} className="hero__badges">
            <div className="hero__badge">
              <Star size={18} fill="currentColor" strokeWidth={0} />
              <div>
                <strong>{CLINIC.rating}</strong>
                <span>Google Rating</span>
              </div>
            </div>
            <div className="hero__badge">
              <Users size={18} strokeWidth={2} />
              <div>
                <strong>{CLINIC.branches}</strong>
                <span>Branches Across India</span>
              </div>
            </div>
          </motion.div>

          <motion.div custom={5} variants={fadeUp}>
            <a href={CLINIC.phoneHref} className="btn btn-primary hero__cta">
              <PhoneCall size={18} />
              Speak to a Specialist
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          id="booking-form"
          className="hero__form-card"
          initial={{ opacity: 0, y: 34, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__form-head">
            <h3>Book a Consultation in Krishnagiri</h3>
            <p>Tell us where you&apos;d like to be seen — our team will call you back within 30 minutes.</p>
          </div>
          <AppointmentForm idPrefix="hero" onCallClick={onCallClick} compact />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
