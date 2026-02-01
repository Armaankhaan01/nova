'use client';

import { motion } from 'framer-motion';

const navLinks = ['Signals', 'About'];

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
      className="fixed top-0 left-0 w-full z-50"
      style={{
        background: 'linear-gradient(180deg, rgba(14,14,16,0.72) 0%, rgba(14,14,16,0) 100%)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      <nav className="flex items-center justify-between px-8 py-6 max-w-6xl mx-auto">
        {/* Logo */}
        <span
          className="tracking-widest text-sm font-sans font-medium uppercase"
          style={{
            color: 'var(--nova-accent)',
            fontFamily: 'var(--font-jost), sans-serif',
            letterSpacing: '0.28em',
          }}
        >
          NOVA
        </span>

        {/* Nav links */}
        <ul className="flex gap-8">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href="#"
                className="text-xs font-sans uppercase tracking-widest transition-colors duration-500"
                style={{
                  color: 'var(--nova-text-dim)',
                  fontFamily: 'var(--font-jost), sans-serif',
                  letterSpacing: '0.22em',
                }}
                onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = 'var(--nova-text-mid)')}
                onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.color = 'var(--nova-text-dim)')}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </motion.header>
  );
}
