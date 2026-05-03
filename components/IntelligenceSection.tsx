'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { blurSlideUp, blurSlideUpReduced, staggerContainer, imageEntrance, imageEntranceReduced } from '@/lib/animations'

const contextItems = [
  {
    label: 'University Nuance',
    body: 'Identified UM Engineering rigor; adjusted weight for GPA vs Industry Internship prestige.',
  },
  {
    label: 'Career Velocity',
    body: "Mapped 3-year stint at Grab during hyper-growth; categorised as 'High Stress Resilience'.",
  },
]

export default function IntelligenceSection() {
  const prefersReducedMotion = useReducedMotion()
  const entrance = prefersReducedMotion ? blurSlideUpReduced : blurSlideUp
  const imgAnim = prefersReducedMotion ? imageEntranceReduced : imageEntrance

  return (
    <section id="intelligence" aria-labelledby="intelligence-heading" className="py-section-gap">
      {/* Section header */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <motion.h2
          variants={entrance}
          id="intelligence-heading"
          className="font-display text-h1 font-normal mb-6"
        >
          It knows{' '}
          <span className="text-primary-container">UM</span>{' '}
          from{' '}
          <span className="text-primary-container/40">UiTM.</span>
        </motion.h2>
        <motion.p variants={entrance} className="font-body text-body-md text-on-surface-variant">
          HINT is trained on the specific career trajectories of Southeast Asian professionals. It
          understands the cultural weight of specific GLCs, the rigors of local academia, and the true
          meaning of a &ldquo;Sabbatical&rdquo; in the post-MCO era.
        </motion.p>
      </motion.div>

      {/* Candidate analysis card */}
      <motion.div
        variants={entrance}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="liquid-glass w-full rounded-2xl p-8 md:p-12 relative overflow-hidden"
      >
        {/* Match certainty badge */}
        <div className="absolute top-0 right-0 p-6 md:p-8">
          <div
            className="flex items-center gap-2 px-3 py-1 bg-success/10 border border-success/20 rounded-full"
            role="status"
            aria-label="Match certainty: High"
          >
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" aria-hidden="true" />
            <span className="font-body text-micro font-semibold tracking-widest uppercase text-success">
              High Match Certainty
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {/* Candidate profile */}
          <div className="md:col-span-1 md:border-r md:border-on-surface/5 md:pr-12">
            <motion.div
              variants={imgAnim}
              className="w-24 h-24 rounded-full overflow-hidden mb-6 border-2 border-primary-container/30"
            >
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHDs60FKF-mTDVS7MQw6-eAnO4GyoZ9FAMfJpTjdWGtmeJW1d_k2Xf_4D4-lia4mb1yGd_5Ts1k8lJZannSjNtNsQYZE_fveNDLGXZnyaksgV5c1F6M13HGa3k6KNIUvSGbynUaySn2noMdr8GSGbor1Pmb_18IZGklF-_-kEbu5cCwmFzXTifWI8XrmdBwKJX8baZREQasg_CHc__75FrnyOL8BT4ikoHHgoFi_592p7HvLy_3gjb9Ijyd0VRvRJVwkXVXZb5FPI"
                alt="Farid Anwar — Senior Project Lead candidate profile"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                loading="lazy"
                width={96}
                height={96}
              />
            </motion.div>
            <h3 className="font-display text-h2 font-normal mb-1">Farid Anwar</h3>
            <p className="font-body text-label-caps font-semibold tracking-widest uppercase text-on-surface-variant mb-4">
              Senior Project Lead
            </p>
            {/* Technical resilience bar */}
            <div aria-label="Technical Resilience score: 92%">
              <div className="h-1 w-full bg-on-surface/5 rounded-full overflow-hidden mb-1">
                <motion.div
                  className="h-full bg-primary-container rounded-full"
                  initial={{ width: '0%' }}
                  whileInView={{ width: '92%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: 'easeOut', delay: 0.3 }}
                />
              </div>
              <span className="font-body text-micro font-semibold tracking-widest uppercase text-on-surface/50">
                Technical Resilience: 92%
              </span>
            </div>
          </div>

          {/* Context analysis */}
          <div className="md:col-span-2 space-y-8">
            <div>
              <p className="font-body text-micro font-semibold tracking-widest uppercase text-primary-container mb-4">
                Local Context Autopsy
              </p>
              <div className="grid sm:grid-cols-2 gap-4 md:gap-8">
                {contextItems.map((item) => (
                  <motion.div
                    key={item.label}
                    variants={entrance}
                    className="liquid-glass-strong p-4 rounded-lg border-l-2 border-primary-container/50"
                  >
                    <p className="font-body text-micro font-semibold tracking-widest uppercase text-primary-container/80 mb-2">
                      {item.label}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant leading-relaxed text-xs">
                      {item.body}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* AI insight quote */}
            <motion.blockquote
              variants={entrance}
              className="font-body text-body-md text-on-surface-variant italic border-l-2 border-on-surface/20 pl-6 py-2"
            >
              &ldquo;The candidate shows linguistic patterns consistent with leadership at top-tier consulting
              firms, despite the current mid-market job title. High potential for rapid horizontal
              scaling.&rdquo;
            </motion.blockquote>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
