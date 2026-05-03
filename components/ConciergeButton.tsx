'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { easing } from '@/lib/tokens'

export default function ConciergeButton() {
  const [expanded, setExpanded] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="fixed bottom-8 right-8 z-50" role="complementary" aria-label="Concierge access">
      <motion.button
        type="button"
        aria-label={expanded ? 'Close concierge panel' : 'Open concierge access'}
        aria-expanded={expanded}
        onClick={() => setExpanded((e) => !e)}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        transition={easing.springFast}
        className="liquid-glass px-4 py-4 rounded-full flex items-center gap-3 focus-ring overflow-hidden"
        style={{ maxWidth: expanded ? '200px' : '56px', transition: 'max-width 0.5s ease' }}
      >
        <div
          className="w-2 h-2 bg-primary-container rounded-full shrink-0"
          aria-hidden="true"
        />
        <AnimatePresence>
          {expanded && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto', transition: { duration: 0.3 } }}
              exit={{ opacity: 0, width: 0, transition: { duration: 0.2 } }}
              className="font-body text-micro font-semibold tracking-widest uppercase text-on-surface whitespace-nowrap overflow-hidden"
            >
              Concierge Access
            </motion.span>
          )}
        </AnimatePresence>
        <span className="material-symbols-outlined text-primary-container shrink-0 text-xl" aria-hidden="true">
          chat_bubble
        </span>
      </motion.button>
    </div>
  )
}
