'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { blurSlideUp, blurSlideUpReduced, staggerContainer } from '@/lib/animations'
import { easing } from '@/lib/tokens'

const cards = [
  {
    icon: 'filter_list_off',
    title: 'Semantic Blindness',
    body: 'Legacy tools miss the talent hiding behind modest titles.',
    offset: false,
  },
  {
    icon: 'hourglass_empty',
    title: 'The Drift Gap',
    body: 'Human fatigue leads to a 40% drop in selection precision after hour two.',
    offset: true,
  },
]

export default function ProblemSection() {
  const prefersReducedMotion = useReducedMotion()
  const entrance = prefersReducedMotion ? blurSlideUpReduced : blurSlideUp

  return (
    <section id="problem" aria-labelledby="problem-heading" className="py-section-gap">
      <div className="grid md:grid-cols-2 gap-gutter items-center">
        {/* Left: text */}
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
            The Status Quo
          </motion.p>
          <motion.h2
            variants={entrance}
            id="problem-heading"
            className="font-display text-h1 font-normal"
          >
            Friday night, 200 resumes,{' '}
            <span className="italic text-outline-variant">one inbox.</span>
          </motion.h2>
          <motion.p variants={entrance} className="font-body text-body-lg font-light text-on-surface-variant">
            Traditional ATS systems fail because they search for keywords. But quality in the Malaysian
            market isn&apos;t a keyword—it&apos;s a pattern of progression, a choice of verbs, and the weight
            of industry clusters.
          </motion.p>
        </motion.div>

        {/* Right: staggered glass cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 gap-4"
          aria-label="Problem areas"
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={entrance}
              whileHover={prefersReducedMotion ? undefined : { y: -7, scale: 1.018 }}
              transition={easing.spring}
              className={`liquid-glass p-8 rounded-xl aspect-square flex flex-col justify-end gap-4 ${card.offset ? 'mt-8' : ''}`}
            >
              <span className="material-symbols-outlined text-primary-container text-3xl" aria-hidden="true">
                {card.icon}
              </span>
              <h3 className="font-body text-label-caps font-semibold tracking-widest uppercase text-on-surface">
                {card.title}
              </h3>
              <p className="font-body text-micro text-on-surface-variant leading-relaxed">
                {card.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
