import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'
import saufudPhoto from '../assets/saufud.webp'

const LINKEDIN_URL = 'https://www.linkedin.com/in/saufud-alehan-1b227a318/'

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/saufud',
    icon: FaGithub,
    external: true,
  },
  {
    name: 'LinkedIn',
    href: LINKEDIN_URL,
    icon: FaLinkedinIn,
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

export default function Hero() {
  const handleDiscussClick = (event) => {
    const target = document.querySelector('#about')
    if (target) {
      event.preventDefault()
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-[100svh] lg:h-[100svh] lg:min-h-[600px] w-full overflow-hidden pt-16 sm:pt-20 flex flex-col justify-between"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-20 -left-24 h-[340px] w-[460px] rounded-full bg-sky-300/25 blur-[110px] dark:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-[14%] -right-24 h-[340px] w-[460px] rounded-full bg-blue-400/20 blur-[115px] dark:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[360px] w-[440px] sm:h-[460px] sm:w-[660px] rounded-full bg-[#93C5FD]/60 blur-[95px] opacity-100 dark:opacity-0 transition-opacity duration-500 ease-in-out"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-[380px] w-[460px] sm:h-[480px] sm:w-[680px] rounded-full bg-[#BFDBFE]/80 blur-[100px] opacity-100 dark:opacity-0 transition-opacity duration-500 ease-in-out"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#BFDBFE]/40 via-[#DBEAFE]/15 to-transparent opacity-100 dark:opacity-0 transition-opacity duration-500 ease-in-out"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-[420px] w-[580px] rounded-full bg-blue-600/20 blur-[110px] opacity-0 dark:opacity-100 transition-opacity duration-500 ease-in-out"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-20 h-[420px] w-[580px] rounded-full bg-cyan-500/15 blur-[110px] opacity-0 dark:opacity-100 transition-opacity duration-500 ease-in-out"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-[115px] sm:bottom-[150px] md:bottom-[175px] lg:bottom-auto lg:top-[52%] lg:-translate-y-1/2 z-0 flex justify-center overflow-hidden"
      >
        <span className="text-[clamp(2.5rem,9vw,9.4rem)] font-black uppercase tracking-[-0.04em] leading-none whitespace-nowrap text-slate-900/[0.045] dark:text-white/[0.045] transition-colors duration-500 ease-in-out">
          FULLSTACK DEVELOPER
        </span>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto w-full flex-1 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:flex lg:items-stretch lg:justify-between gap-y-4 sm:gap-y-6 md:gap-x-8">
        <div className="flex flex-col items-center text-center md:items-start md:text-left justify-between pt-4 pb-1 sm:py-6 lg:py-8 xl:py-12 lg:w-[290px] xl:w-[340px] z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center md:items-start"
          >
            <h1 className="italic uppercase tracking-[-0.03em] leading-[0.96] text-[2.55rem] sm:text-5xl lg:text-[3.35rem] xl:text-[4.15rem] 2xl:text-[4.5rem] text-slate-950 dark:text-white transition-colors duration-500 ease-in-out">
              <span className="block font-medium">I&apos;M</span>
              <span className="block font-extrabold">SAUFUD</span>
            </h1>

            <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-3">
              <a
                href="#about"
                onClick={handleDiscussClick}
                className="inline-flex items-center gap-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>Let&apos;s Discuss</span>
                <ArrowRight size={16} strokeWidth={2.2} />
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Connect professionally with Saufud Alehan on LinkedIn"
                className="group inline-flex items-center gap-2 rounded-full border border-blue-200/90 bg-white/85 hover:bg-blue-50 hover:border-blue-300 text-slate-900 dark:border-white/15 dark:bg-slate-900/75 dark:hover:bg-slate-800/90 dark:hover:border-sky-400/40 dark:text-slate-100 backdrop-blur-md px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <FaLinkedinIn
                  className="h-3.5 w-3.5 text-[#0A66C2] dark:text-sky-400 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={2.2}
                  className="text-slate-500 dark:text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600 dark:group-hover:text-sky-400"
                />
              </a>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 md:mt-6 lg:mt-0 max-w-[330px] md:max-w-[300px] lg:max-w-[270px] xl:max-w-[315px] text-xs sm:text-sm xl:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 transition-colors duration-500 ease-in-out"
          >
            Hello, I&apos;m Saufud Alehan, a Fullstack Developer passionate about building
            scalable web apps and AI-powered digital experiences.
          </motion.p>
        </div>

        <div className="flex flex-col items-center text-center md:items-end md:text-left justify-between py-1 sm:py-4 md:py-6 lg:py-8 xl:py-12 lg:w-[290px] xl:w-[340px] z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center md:items-start w-full max-w-[285px] lg:max-w-[260px] xl:max-w-[290px]"
          >
            <p className="text-xs sm:text-sm md:text-base font-bold text-slate-900 dark:text-white transition-colors duration-500 ease-in-out">
              Follow Me
            </p>

            <div className="mt-2.5 flex items-center justify-center md:justify-start gap-2.5 sm:gap-3">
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
                    className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-blue-100/80 text-slate-800 hover:bg-blue-600 hover:text-white dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                )
              })}
            </div>

            <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300 transition-colors duration-500 ease-in-out">
              I build scalable architectures and craft intuitive web interfaces.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 md:mt-6 lg:mt-0 w-full max-w-[300px] lg:max-w-[260px] xl:max-w-[290px]"
          >
            <h2 className="font-black uppercase tracking-[-0.03em] leading-[0.98] md:leading-[0.95] text-xl sm:text-2xl md:text-[2.25rem] lg:text-[2.25rem] xl:text-[2.85rem] 2xl:text-[3.3rem] text-slate-950 dark:text-white text-center md:text-left transition-colors duration-500 ease-in-out">
              <span className="md:block">FULLSTACK </span>
              <span className="md:block">WEB </span>
              <span className="md:block">DEVELOPER</span>
            </h2>
          </motion.div>
        </div>

        <div className="md:col-span-2 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 relative flex items-end justify-center self-end z-10 mt-2 lg:mt-0">
          <motion.img
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            src={saufudPhoto}
            alt="Saufud Alehan — Fullstack Developer"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            draggable={false}
            className="w-[270px] sm:w-[340px] md:w-[400px] lg:w-auto lg:h-[82vh] xl:h-[84vh] lg:max-h-[760px] aspect-square max-w-full h-auto object-contain object-bottom select-none drop-shadow-[0_14px_34px_rgba(15,23,42,0.1)] dark:drop-shadow-[0_18px_42px_rgba(2,6,23,0.65)]"
          />
        </div>
      </div>
    </section>
  )
}
