'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { blurSlideUp, blurSlideUpReduced, staggerContainer } from '@/lib/animations'
import { easing } from '@/lib/tokens'

export default function CTASection() {
  const prefersReducedMotion = useReducedMotion()
  const entrance = prefersReducedMotion ? blurSlideUpReduced : blurSlideUp

  return (
    <section id="cta" aria-labelledby="cta-heading" className="py-section-gap mb-32">
      <motion.div
        variants={entrance}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="liquid-glass p-16 md:p-24 rounded-3xl relative overflow-hidden"
      >
        {/* Gradient overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-primary-container/10 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative z-10 max-w-2xl mx-auto text-center space-y-8"
        >
          <motion.h2
            variants={entrance}
            id="cta-heading"
            className="font-display text-h1 font-normal"
          >
            Your next hire{' '}
            <span className="italic">starts here.</span>
          </motion.h2>

          <motion.p variants={entrance} className="font-body text-body-md text-on-surface-variant">
            Join the private beta. We are onboarding 10 Malaysian HR teams this quarter to define the
            future of local hiring intelligence.
          </motion.p>

          <motion.div variants={entrance} className="pt-4">
            <motion.button
              type="button"
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { scale: 1.05, boxShadow: '0 0 40px rgba(255,184,0,0.25)' }
              }
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={easing.springFast}
              className="liquid-glass-strong px-16 py-5 rounded-full font-body text-body-md font-semibold tracking-[0.2em] uppercase text-on-surface focus-ring"
            >
              Join Beta
            </motion.button>
          </motion.div>

          <motion.p
            variants={entrance}
            className="font-body text-micro font-semibold tracking-widest uppercase text-on-surface/40"
          >
            Strictly Limited Enrollment · Founder-Led Onboarding
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  )
}
