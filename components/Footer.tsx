const footerLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Security Disclosure', href: '#' },
]

export default function Footer() {
  return (
    <footer className="bg-true-black border-t border-on-surface/10 pt-16 pb-8">
      <div className="container-page flex flex-col items-center gap-8">
        <p className="font-body text-xl font-black text-on-surface/80 tracking-tighter" aria-label="HINT">
          HINT
        </p>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap justify-center gap-6 md:gap-8">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="font-body text-micro font-semibold tracking-widest uppercase text-secondary hover:text-primary-container transition-colors duration-200 focus-ring rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="font-body text-micro font-semibold tracking-widest uppercase text-on-surface/60">
          &copy; {new Date().getFullYear()} HINT. Engineered for discretion.
        </p>
      </div>
    </footer>
  )
}
