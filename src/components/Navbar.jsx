import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../context/themeContext'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'certificates', label: 'Certificates', href: '#certificates' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

/**
 * Minimalist full-width sticky/fixed Navbar following the clean editorial reference,
 * with Theme Toggle (Sun/Moon), scroll-synced active indicator, and Royal Blue CTA pill.
 */
export default function Navbar() {
  const [activeNav, setActiveNav] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()

  const headerRef = useRef(null)
  const scrollLockRef = useRef(null)
  const lockTimerRef = useRef(null)

  const clearScrollLock = useCallback(() => {
    scrollLockRef.current = null
    if (lockTimerRef.current) {
      window.clearTimeout(lockTimerRef.current)
      lockTimerRef.current = null
    }
  }, [])

  const syncWithScroll = useCallback(() => {
    const scrollY = window.scrollY
    setScrolled(scrollY > 16)

    const lock = scrollLockRef.current
    if (lock) {
      const targetEl = document.getElementById(lock.targetId)
      const reachedTop = lock.targetId === 'home' && scrollY <= 8
      const reachedTarget =
        targetEl && Math.abs(targetEl.getBoundingClientRect().top) <= 16
      const reachedBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 24

      if (
        reachedTop ||
        reachedTarget ||
        (lock.targetId === 'contact' && reachedBottom) ||
        performance.now() >= lock.until
      ) {
        clearScrollLock()
      } else {
        return
      }
    }

    if (scrollY <= 24) {
      setActiveNav(NAV_ITEMS[0].label)
      return
    }

    const docEl = document.documentElement
    if (window.innerHeight + scrollY >= docEl.scrollHeight - 24) {
      setActiveNav(NAV_ITEMS[NAV_ITEMS.length - 1].label)
      return
    }

    const navHeight = headerRef.current?.offsetHeight ?? 80
    const triggerLine = Math.min(
      Math.max(navHeight + 80, window.innerHeight * 0.32),
      320,
    )

    let current = NAV_ITEMS[0].label
    for (const item of NAV_ITEMS) {
      const section = document.getElementById(item.id)
      if (!section) continue
      if (section.getBoundingClientRect().top <= triggerLine) {
        current = item.label
      }
    }

    setActiveNav(current)
  }, [clearScrollLock])

  useEffect(() => {
    let rafId = null

    const scheduleSync = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(() => {
        rafId = null
        syncWithScroll()
      })
    }

    const handleManualInterrupt = () => {
      if (scrollLockRef.current) {
        clearScrollLock()
        scheduleSync()
      }
    }

    const handleScrollEnd = () => {
      if (scrollLockRef.current) {
        clearScrollLock()
      }
      scheduleSync()
    }

    scheduleSync()
    window.addEventListener('scroll', scheduleSync, { passive: true })
    window.addEventListener('resize', scheduleSync, { passive: true })
    window.addEventListener('hashchange', scheduleSync)
    window.addEventListener('scrollend', handleScrollEnd)
    window.addEventListener('wheel', handleManualInterrupt, { passive: true })
    window.addEventListener('touchstart', handleManualInterrupt, {
      passive: true,
    })

    const mainEl = document.querySelector('main')
    let resizeObserver = null
    if (mainEl && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleSync)
      resizeObserver.observe(mainEl)
    }

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
      clearScrollLock()
      window.removeEventListener('scroll', scheduleSync)
      window.removeEventListener('resize', scheduleSync)
      window.removeEventListener('hashchange', scheduleSync)
      window.removeEventListener('scrollend', handleScrollEnd)
      window.removeEventListener('wheel', handleManualInterrupt)
      window.removeEventListener('touchstart', handleManualInterrupt)
      if (resizeObserver) {
        resizeObserver.disconnect()
      }
    }
  }, [syncWithScroll, clearScrollLock])

  const lockNavDuringSmoothScroll = (item) => {
    clearScrollLock()
    scrollLockRef.current = {
      label: item.label,
      targetId: item.id,
      until: performance.now() + 950,
    }
    lockTimerRef.current = window.setTimeout(() => {
      clearScrollLock()
      syncWithScroll()
    }, 980)
  }

  const handleNavClick = (event, item) => {
    setActiveNav(item.label)
    setMobileOpen(false)
    lockNavDuringSmoothScroll(item)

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
    const contactItem = NAV_ITEMS[NAV_ITEMS.length - 1]
    setActiveNav(contactItem.label)
    setMobileOpen(false)
    lockNavDuringSmoothScroll(contactItem)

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
      ref={headerRef}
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
                aria-current={isActive ? 'location' : undefined}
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
                    aria-current={isActive ? 'location' : undefined}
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
