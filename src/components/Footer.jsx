import { ArrowUp } from 'lucide-react'
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/saufud-alehan-1b227a318/',
    icon: FaLinkedinIn,
    external: true,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/saufud',
    icon: FaGithub,
    external: true,
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/saufuddd',
    icon: FaInstagram,
    external: true,
  },
  {
    name: 'Email',
    href: 'mailto:ufudjeff8@gmail.com',
    icon: FaEnvelope,
    external: false,
  },
]

/**
 * Minimalist Footer with quick navigation, consistent social links, and Back to Top action.
 */
export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavClick = (event, href) => {
    if (href === '#home') {
      event.preventDefault()
      handleScrollToTop()
      return
    }
    const target = document.querySelector(href)
    if (target) {
      event.preventDefault()
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="relative z-10 overflow-hidden border-t border-blue-200/70 bg-gradient-to-b from-white/85 via-blue-50/55 to-sky-100/45 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/75 dark:bg-none transition-colors duration-500 ease-in-out">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-16 left-1/4 h-44 w-96 rounded-full bg-blue-400/15 blur-[95px] dark:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-12 right-12 h-40 w-72 rounded-full bg-sky-300/20 blur-[90px] dark:hidden"
      />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="italic font-semibold text-lg sm:text-xl tracking-tight text-slate-950 dark:text-white transition-colors"
            >
              Saufud Alehan
            </a>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Fullstack Web Developer
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          >
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-xs sm:text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-sky-400 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {SOCIAL_LINKS.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer noopener' : undefined}
                  aria-label={item.name}
                  title={item.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-slate-700 hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-200"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )
            })}

            <button
              type="button"
              onClick={handleScrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-blue-200/80 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white dark:border-slate-800 dark:bg-slate-900 dark:text-sky-400 dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <ArrowUp size={15} strokeWidth={2.2} />
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200/70 pt-6 text-center dark:border-slate-800/80">
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            &copy; 2026 Saufud Alehan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
