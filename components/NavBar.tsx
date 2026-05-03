'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { conditionalElement } from '@/lib/animations'
import { easing } from '@/lib/tokens'

const links = [
  { label: 'Home', href: '#home', active: true },
  { label: 'Intellect', href: '#intelligence', active: false },
  { label: 'Methodology', href: '#divergence', active: false },
]

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const menuVariants = prefersReducedMotion ? conditionalElement : {
    hidden: { opacity: 0, y: -8, filter: 'blur(8px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.3, ease: easing.standard } },
    exit: { opacity: 0, y: -4, filter: 'blur(4px)', transition: { duration: 0.2 } },
  }

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 w-[calc(100%-32px)] max-w-[1200px] mt-5 mx-auto nav-glass rounded-full"
      >
        {/* Logo */}
        <a href="#home" className="text-2xl font-black tracking-tighter text-on-surface focus-ring rounded-sm">
          HINT
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-10" role="menubar">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              role="menuitem"
              className={`nav-link focus-ring rounded-sm ${link.active ? 'active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <motion.a
          href="#cta"
          whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          transition={easing.springFast}
          className="hidden md:flex px-5 py-2 bg-primary-container text-on-primary-fixed font-body text-[11px] font-semibold tracking-widest uppercase rounded-full focus-ring"
        >
          Join Beta
        </motion.a>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((o) => !o)}
          className="md:hidden flex flex-col gap-1.5 p-2 focus-ring rounded-sm"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-5 h-px bg-on-surface"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-5 h-px bg-on-surface"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-5 h-px bg-on-surface"
          />
        </button>
      </nav>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="menu"
            aria-label="Mobile navigation"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-20 left-4 right-4 z-40 md:hidden liquid-glass rounded-2xl p-6 flex flex-col gap-4"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                role="menuitem"
                onClick={() => setMenuOpen(false)}
                className={`nav-link text-base py-2 focus-ring rounded-sm ${link.active ? 'active' : ''}`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#cta"
              onClick={() => setMenuOpen(false)}
              className="mt-2 px-5 py-3 bg-primary-container text-on-primary-fixed font-body text-[11px] font-semibold tracking-widest uppercase rounded-full text-center focus-ring"
            >
              Join Beta
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
