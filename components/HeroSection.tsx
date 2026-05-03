'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { easing } from '@/lib/tokens'

const HEADLINE_LINE1 = 'The Architecture of'
const HEADLINE_ITALIC = 'Hidden Intent.'

function WordByWord({
  text,
  italic = false,
  startIndex = 0,
}: {
  text: string
  italic?: boolean
  startIndex?: number
}) {
  const prefersReducedMotion = useReducedMotion()
  const words = text.split(' ')

  if (prefersReducedMotion) {
    return (
      <span className={italic ? 'italic' : ''}>
        {text}
      </span>
    )
  }

  return (
    <>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className={italic ? 'italic' : ''}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
          initial={{ filter: 'blur(10px)', opacity: 0, y: 40 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: (startIndex + i) * 0.1,
            ease: easing.standard,
          }}
        >
          {word}
        </motion.span>
      ))}
    </>
  )
}

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion()

  const fadeIn = (delay: number) =>
    prefersReducedMotion
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.7, delay } }
      : {
          initial: { opacity: 0, filter: 'blur(12px)', y: 20 },
          animate: { opacity: 1, filter: 'blur(0px)', y: 0 },
          transition: { duration: 0.7, delay, ease: easing.standard },
        }

  const line1Words = HEADLINE_LINE1.split(' ')
  const italicWords = HEADLINE_ITALIC.split(' ')

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative w-full h-screen flex flex-col items-center justify-center text-center px-gutter overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <motion.img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB-e7hkcj0l204ojVhbArEiVh6nDQgiVnai-tDNeu2HdZQ6pUqF2WocyTajMJeVpy46MOZRzuBtFm-heeIZbs_XGL38BGi-sswiOeY4puOIUQ9ski4RRQQ_5PfpjnCCV0RalenhIX-LWy3Z598q0jP_ozhawk9YvJUwytyTVu9AapbJHovKGm8kxfydXydeUSYPDrVX5mdPdeAQUPdLjZUeX91a4-Hf_nkVemzGC8PoFswtS-tkIfVJ_gSvLU4Ck0Ebraeyjgf4uk"
          alt=""
          className="w-full h-full object-cover opacity-40 blur-2xl scale-110"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 1.2, ease: easing.standard }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl">
        {/* Eyebrow label */}
        <motion.p
          className="font-body text-label-caps font-semibold tracking-[0.12em] uppercase text-primary-container mb-6"
          {...fadeIn(0.1)}
        >
          Engineered for Discretion
        </motion.p>

        {/* Word-by-word headline */}
        <h1
          className="font-display text-display-hero font-normal leading-none mb-8"
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', rowGap: '0.1em' }}
        >
          <WordByWord text={HEADLINE_LINE1} startIndex={0} />
          <WordByWord text={HEADLINE_ITALIC} italic startIndex={line1Words.length} />
        </h1>

        {/* Subtext */}
        <motion.p
          className="font-body text-body-lg font-light text-on-surface-variant max-w-2xl mx-auto mb-10 leading-relaxed"
          {...fadeIn(0.5 + (line1Words.length + italicWords.length) * 0.1)}
        >
          Malaysian CVs are built on nuance. HINT decodes the subtle linguistic markers that separate
          high-performers from the noise.
        </motion.p>

        {/* CTA button */}
        <motion.div
          {...fadeIn(0.6 + (line1Words.length + italicWords.length) * 0.1)}
        >
          <motion.a
            href="#cta"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.05, boxShadow: '0 0 30px rgba(255,184,0,0.3)' }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="inline-block liquid-glass-strong px-12 py-4 rounded-full font-body text-label-caps font-semibold tracking-[0.12em] uppercase text-on-surface focus-ring"
          >
            Begin the Protocol
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 2, duration: 0.8 }}
        aria-hidden="true"
      >
        <span className="font-body text-micro font-semibold tracking-[0.2em] uppercase">Scroll to decode</span>
        <span className="material-symbols-outlined text-sm animate-bounce">expand_more</span>
      </motion.div>
    </section>
  )
}
