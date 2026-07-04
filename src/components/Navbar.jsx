import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, X, Moon, Sun } from 'lucide-react'
import { navLinks } from '../data/data'
import { useActiveSection } from '../hooks/useActiveSection'

/**
 * Sticky floating glass navbar with smooth-scroll links, an active-section
 * indicator, a mobile menu, and a day/night theme toggle (the moon easter egg).
 */
export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(navLinks.map((l) => l.id))

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 mx-auto w-[95%] max-w-5xl"
    >
      <nav className="glass flex items-center justify-between rounded-full px-5 py-3">
        {/* Brand */}
        <button
          onClick={() => scrollTo('home')}
          className="flex items-center gap-2 font-display text-lg font-semibold"
        >
          <Heart className="h-5 w-5 text-blush" fill="currentColor" strokeWidth={0} />
          <span className="text-gradient">A &amp; A</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => scrollTo(link.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  active === link.id ? 'text-white' : 'text-silver/70 hover:text-white'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary/30 ring-1 ring-primary/40"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* Day/Night toggle — also triggerable by clicking the moon */}
          <button
            onClick={onToggleTheme}
            className="rounded-full p-2 text-silver/80 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Toggle day / night"
            title="Toggle day / night"
          >
            {theme === 'dark' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="rounded-full p-2 text-white lg:hidden"
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass mt-2 grid grid-cols-2 gap-1 rounded-3xl p-3 lg:hidden"
          >
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className={`w-full rounded-2xl px-4 py-2.5 text-left text-sm ${
                    active === link.id ? 'bg-primary/30 text-white' : 'text-silver/80'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
