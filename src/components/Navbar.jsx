import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../context/themeContext'

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

/**
 * Minimalist full-width sticky/fixed Navbar following the clean editorial reference,
 * with Theme Toggle (Sun/Moon) and Royal Blue CTA pill.
 */
export default function Navbar() {
  const [activeNav, setActiveNav] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (event, item) => {
    setActiveNav(item.label)
    setMobileOpen(false)

    if (item.href === '#home') {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const target = document.querySelector(item.href)
    if (target) {
      event.preventDefault()
      target.scrollIntoView({ behavior: 'smooth' })
    } else {
      event.preventDefault()
    }
  }

  const handleCtaClick = (event) => {
    setActiveNav('Contact')
    setMobileOpen(false)
    const target = document.querySelector('#contact')
    if (target) {
      event.preventDefault()
      target.scrollIntoView({ behavior: 'smooth' })
    } else {
      event.preventDefault()
    }
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/60 dark:border-white/10 shadow-[0_4px_24px_-8px_rgba(15,23,42,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
          className="italic font-semibold text-base sm:text-xl tracking-tight whitespace-nowrap rounded-lg px-1 py-0.5 text-slate-950 dark:text-white transition-colors duration-500 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Saufud Alehan
        </a>

        <div className="hidden md:flex items-center gap-4 lg:gap-7 xl:gap-9">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.label
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className={`relative rounded-md px-1 py-1 text-[13px] lg:text-sm font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'text-slate-950 dark:text-white font-semibold'
                    : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-blue-600 dark:bg-sky-400"
                  />
                )}
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-slate-900/75 dark:text-sky-400 dark:hover:bg-slate-800 transition-colors duration-500 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isDark ? (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                  transition={{ duration: 0.22, ease: 'easeInOut' }}
                  className="flex items-center justify-center"
                >
                  <Moon size={16} strokeWidth={2.1} />
                </motion.span>
              ) : (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: 90, scale: 0.6 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
                  transition={{ duration: 0.22, ease: 'easeInOut' }}
                  className="flex items-center justify-center"
                >
                  <Sun size={16} strokeWidth={2.1} />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <a
            href="#contact"
            onClick={handleCtaClick}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-blue-600 hover:bg-blue-700 text-white px-3.5 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-medium shadow-sm shadow-blue-600/25 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Get in touch
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-800 dark:border-white/15 dark:bg-slate-900/75 dark:text-slate-100 transition-colors duration-300"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden border-b border-slate-200/70 dark:border-white/10 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md px-4 py-3 shadow-lg"
          >
            <div className="flex flex-col gap-1 max-w-7xl mx-auto">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.label
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 font-semibold dark:bg-blue-500/15 dark:text-sky-400'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
