'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { blurSlideUp, blurSlideUpReduced, staggerContainer, imageEntrance, imageEntranceReduced } from '@/lib/animations'

const features = [
  'Preference Reinforcement',
  'Cultural Fit Weighting',
  'Dynamic Talent Pool Refresh',
]

export default function DivergenceSection() {
  const prefersReducedMotion = useReducedMotion()
  const entrance = prefersReducedMotion ? blurSlideUpReduced : blurSlideUp
  const imgAnim = prefersReducedMotion ? imageEntranceReduced : imageEntrance

  return (
    <section id="divergence" aria-labelledby="divergence-heading" className="py-section-gap">
      <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* Left: visualization card */}
        <motion.div
          variants={imgAnim}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative aspect-video liquid-glass rounded-2xl overflow-hidden flex items-end p-8"
          aria-label="Neural Drift visualization"
        >
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAG-YY2VSpbBbU7RaCmItILjaibiFqtrWyNzcCSyGEXZRQjQF7XWpz-8ZmtCigtORu-6j604G3JFaR3E0mKlelVJo9niJPSuk3N-cFgbru3xHdLG_4D0LrmSpivMXVmSxIQaUFt8r5Vvs1_HkJ9L7-j0Ye-RTP3hR6kMZHNBK6VO_unmPVxGiCCGxWLBfo0yTUnhW8yblTiBnd3kse6FD3_-7ETA_qt47rpKEP4IOaRZBg-tTzevEo-8-5Gia_-WJA_3LAMY3nqS8c"
            alt="Abstract neural pathway visualization showing branching amber decision trees on a dark grid"
            className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay"
            loading="lazy"
          />
          <div className="relative z-10 w-full">
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <p className="font-body text-micro font-semibold tracking-widest uppercase text-primary-container">
                  Evolutionary Loop
                </p>
                <p className="font-display text-h2 font-normal text-on-surface">Neural Drift</p>
              </div>
              <div className="text-right">
                <span
                  className="text-4xl font-light text-on-surface italic"
                  aria-label="Reaction latency: 0.02 milliseconds"
                >
                  0.02ms
                </span>
                <p className="font-body text-micro font-semibold tracking-widest uppercase text-on-surface/40">
                  Reaction Latency
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: text + feature list */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-6"
        >
          <motion.p
            variants={entrance}
            className="font-body text-label-caps font-semibold tracking-[0.12em] uppercase text-primary-container/60"
          >
            Personalised Intelligence
          </motion.p>
          <motion.h2
            variants={entrance}
            id="divergence-heading"
            className="font-display text-h1 font-normal"
          >
            The Loop that{' '}
            <span className="italic text-on-surface">Makes it Yours.</span>
          </motion.h2>
          <motion.p variants={entrance} className="font-body text-body-lg font-light text-on-surface-variant">
            Every time you reject or shortlist, HINT doesn&apos;t just record a preference; it
            re-calibrates its understanding of your brand&apos;s specific DNA. Over time, it starts
            thinking like your best recruiter, but with the speed of light.
          </motion.p>

          <motion.ul
            variants={staggerContainer}
            className="space-y-4 pt-4"
            aria-label="Key capabilities"
          >
            {features.map((feature) => (
              <motion.li
                key={feature}
                variants={entrance}
                className="flex items-center gap-4 font-body text-label-caps font-semibold tracking-widest uppercase text-on-surface"
              >
                <span className="material-symbols-outlined text-primary-container text-lg" aria-hidden="true">
                  check_circle
                </span>
                {feature}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  )
}
