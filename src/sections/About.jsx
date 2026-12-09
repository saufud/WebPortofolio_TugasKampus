import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import {
  BadgeCheck,
  GraduationCap,
  Layers,
  Rotate3d,
  Server,
  Sparkles,
  Trophy,
  User,
  Wrench,
} from 'lucide-react'
import {
  SiClaude,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiGo,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiRailway,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiVercel,
  SiVite,
} from 'react-icons/si'
import { TbApi, TbBrandOpenai, TbSeo } from 'react-icons/tb'
import frontCardImg from '../assets/lanyard/fornt_image.webp'
import brandLogoImg from '../assets/lanyard/logoBrand.webp'

const Lanyard = lazy(() => import('../components/reactbits/Lanyard'))

const HIGHLIGHTS = [
  {
    id: 'education',
    category: 'Pendidikan',
    title: 'S1 Sistem Informasi',
    detail: 'Universitas Pamulang (IPK 3.**/4.00)',
    icon: GraduationCap,
  },
  {
    id: 'national-selection',
    category: 'Seleksi Nasional',
    title: 'Top 30 CREATech Track AI',
    detail: 'Kemenekraf x Google (1.800+ Pendaftar)',
    icon: Trophy,
  },
  {
    id: 'cohort',
    category: 'Cohort & Beasiswa',
    title: 'AI Fullstack & Coding Camp',
    detail: 'Asah (GoTo) & DBS Foundation',
    icon: Sparkles,
  },
  {
    id: 'certification',
    category: 'Sertifikasi Nasional',
    title: 'Certified Junior Web Dev',
    detail: 'BNSP (Top 100 Komdigi)',
    icon: BadgeCheck,
  },
]

const TECH_GROUPS = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: Layers,
    items: [
      { name: 'React.js', icon: SiReact, color: 'text-[#0EA5E9] dark:text-[#38BDF8]' },
      { name: 'Next.js', icon: SiNextdotjs, color: 'text-[#0F172A] dark:text-white' },
      { name: 'Vite', icon: SiVite, color: 'text-[#646CFF] dark:text-[#818CF8]' },
      { name: 'JavaScript (ES6+)', icon: SiJavascript, color: 'text-[#EAB308] dark:text-[#FACC15]' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-[#06B6D4] dark:text-[#38BDF8]' },
      { name: 'HTML5', icon: SiHtml5, color: 'text-[#EA580C] dark:text-[#FB923C]' },
      { name: 'CSS3', icon: SiCss, color: 'text-[#2563EB] dark:text-[#60A5FA]' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & DB',
    icon: Server,
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: 'text-[#16A34A] dark:text-[#4ADE80]' },
      { name: 'Express.js', icon: SiExpress, color: 'text-[#0F172A] dark:text-white' },
      { name: 'Golang', icon: SiGo, color: 'text-[#0891B2] dark:text-[#22D3EE]' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: 'text-[#2563EB] dark:text-[#60A5FA]' },
      { name: 'Supabase', icon: SiSupabase, color: 'text-[#10B981] dark:text-[#34D399]' },
      { name: 'REST API', icon: TbApi, color: 'text-[#0284C7] dark:text-[#38BDF8]' },
      { name: 'JWT & OAuth', icon: SiJsonwebtokens, color: 'text-[#DB2777] dark:text-[#F472B6]' },
    ],
  },
  {
    id: 'tools-ai',
    label: 'Tools & AI',
    icon: Wrench,
    items: [
      { name: 'Git', icon: SiGit, color: 'text-[#EA580C] dark:text-[#FB923C]' },
      { name: 'GitHub', icon: SiGithub, color: 'text-[#0F172A] dark:text-white' },
      { name: 'Vercel', icon: SiVercel, color: 'text-[#0F172A] dark:text-white' },
      { name: 'Railway', icon: SiRailway, color: 'text-[#0F172A] dark:text-white' },
      { name: 'SEO', icon: TbSeo, color: 'text-[#4F46E5] dark:text-[#818CF8]' },
      { name: 'Claude Code', icon: SiClaude, color: 'text-[#D97706] dark:text-[#FB923C]' },
      { name: 'ChatGPT Codex', icon: TbBrandOpenai, color: 'text-[#0D9488] dark:text-[#2DD4BF]' },
      { name: 'Gemini API', icon: SiGooglegemini, color: 'text-[#2563EB] dark:text-[#60A5FA]' },
    ],
  },
]

function LanyardFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center"
    >
      <div className="h-52 w-36 rounded-2xl border border-blue-200/60 bg-white/50 animate-pulse dark:border-white/10 dark:bg-slate-800/40" />
    </div>
  )
}

/**
 * About Section — Interactive 3D ReactBits Lanyard (left) paired with
 * 3D Fluid Glass profile details, achievement cards, and categorized tech stack (right).
 */
export default function About() {
  const lanyardRef = useRef(null)
  const [shouldLoadLanyard, setShouldLoadLanyard] = useState(
    () => typeof IntersectionObserver === 'undefined'
  )

  useEffect(() => {
    if (shouldLoadLanyard) return undefined
    const target = lanyardRef.current
    if (!target) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadLanyard(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' }
    )

    observer.observe(target)
    return () => observer.disconnect()
  }, [shouldLoadLanyard])

  return (
    <section id="about" className="relative w-full overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-12 -left-24 h-[300px] w-[460px] rounded-full bg-sky-300/25 blur-[105px] dark:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 -right-24 h-[320px] w-[500px] rounded-full bg-blue-400/20 blur-[120px] dark:hidden"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <div
            ref={lanyardRef}
            className="relative isolate h-[420px] sm:h-[490px] lg:h-[560px] xl:h-[600px] w-full rounded-3xl border border-blue-200/70 hover:border-blue-400/70 dark:border-white/15 dark:hover:border-white/15 fluid-glass-card overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 -z-10 w-40 h-40 rounded-full bg-blue-400/15 blur-3xl dark:hidden"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white dark:via-white/30 to-transparent opacity-90"
            />

            {shouldLoadLanyard ? (
              <Suspense fallback={<LanyardFallback />}>
                <Lanyard
                  frontImage={frontCardImg}
                  backImage={brandLogoImg}
                  imageFit="cover"
                  cardColor="#ffffff"
                  orientation="portrait"
                  finish="glossy"
                  cornerRadius={0.3}
                  size={0.49}
                  anchor="center"
                  strapLength={1}
                  strapColor="#111111"
                  strapWidth={0.65}
                  metal="silver"
                  gravity={1}
                  damping={0.5}
                  elasticity={0.5}
                  breeze={0.5}
                  interactive
                  intro
                />
              </Suspense>
            ) : (
              <LanyardFallback />
            )}

            <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/75 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#0F172A]/80 backdrop-blur-md shadow-[0_6px_18px_-6px_rgba(56,189,248,0.28)] dark:border-white/15 dark:bg-slate-900/65 dark:text-slate-200 dark:shadow-[0_6px_18px_-6px_rgba(2,6,23,0.6)] transition-colors duration-500 ease-in-out">
                <Rotate3d size={13} className="text-[#0284C7] dark:text-sky-400" />
                <span>Drag or click card to flip</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative isolate overflow-hidden rounded-3xl border border-blue-200/70 hover:border-blue-400/70 dark:border-white/15 dark:hover:border-white/15 p-6 sm:p-8 fluid-glass-card"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 -z-10 w-40 h-40 rounded-full bg-blue-400/15 blur-3xl dark:hidden"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white dark:via-white/30 to-transparent opacity-90"
            />

            <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] uppercase text-[#0284C7] shadow-[0_4px_14px_-4px_rgba(56,189,248,0.28)] dark:border-white/15 dark:bg-white/10 dark:text-sky-400 dark:shadow-none transition-colors duration-500 ease-in-out">
              <User size={12} strokeWidth={2.4} />
              <span>ABOUT ME</span>
            </div>

            <h2 className="mt-4 text-2xl sm:text-3xl lg:text-[2rem] font-extrabold tracking-[-0.03em] leading-[1.18] text-[#0F172A] dark:text-white transition-colors duration-500 ease-in-out">
              Building Scalable Web Applications &amp; AI-Powered Digital Solutions
            </h2>

            <div className="mt-4 space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-[#0F172A]/80 dark:text-slate-300 transition-colors duration-500 ease-in-out">
              <p>
                Mahasiswa Semester 5 S1 Sistem Informasi di{' '}
                <span className="font-semibold text-[#0F172A] dark:text-white">
                  Universitas Pamulang PSDKU Serang
                </span>{' '}
                (IPK <span className="font-semibold text-[#0F172A] dark:text-white">3.** / 4.00</span>)
                yang berfokus pada{' '}
                <span className="font-semibold text-[#0F172A] dark:text-white">
                  Full Stack Web Development
                </span>{' '}
                dan integrasi AI modern.
              </p>
              <p>
                Berpengalaman membangun arsitektur backend RESTful API yang aman (JWT &amp; OAuth)
                hingga antarmuka web interaktif yang teroptimasi SEO, dengan terbiasa memanfaatkan
                AI engineering workflows untuk mempercepat pengembangan perangkat lunak yang bersih
                dan terukur.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.12 + idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -3, scale: 1.01 }}
                  className="group relative isolate overflow-hidden rounded-2xl border border-blue-200/70 hover:border-blue-400/70 dark:border-white/15 dark:hover:border-white/15 p-4 sm:p-5 fluid-glass-card"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 -z-10 w-40 h-40 rounded-full bg-blue-400/15 blur-3xl dark:hidden"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white dark:via-white/30 to-transparent opacity-90"
                  />

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white bg-gradient-to-br from-white via-[#E0F2FE] to-[#BAE6FD]/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_4px_12px_-3px_rgba(56,189,248,0.28)] dark:border-white/15 dark:from-slate-800/90 dark:via-slate-800/80 dark:to-slate-900/90 dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.14),0_4px_12px_-3px_rgba(2,6,23,0.5)] transition-colors duration-500 ease-in-out">
                      <Icon
                        size={18}
                        strokeWidth={2.1}
                        className="text-[#0284C7] dark:text-sky-400 transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#0284C7] dark:text-sky-400 transition-colors duration-500 ease-in-out">
                        {item.category}
                      </p>
                      <h3 className="mt-1 text-[15px] font-bold tracking-[-0.01em] text-[#0F172A] dark:text-white transition-colors duration-500 ease-in-out">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-[13px] text-[#0F172A]/70 dark:text-slate-300 transition-colors duration-500 ease-in-out">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative isolate rounded-3xl border border-blue-200/70 hover:border-blue-400/70 dark:border-white/15 dark:hover:border-white/15 p-5 sm:p-6 fluid-glass-card"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-3xl dark:hidden"
            >
              <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-blue-400/15 blur-3xl" />
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white dark:via-white/30 to-transparent opacity-90"
            />

            <div className="space-y-4">
              {TECH_GROUPS.map((group) => {
                const GroupIcon = group.icon
                return (
                  <div
                    key={group.id}
                    className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-4"
                  >
                    <div className="flex items-center gap-2 sm:w-32 shrink-0">
                      <GroupIcon
                        size={14}
                        strokeWidth={2.2}
                        className="text-[#0284C7] dark:text-sky-400 transition-colors duration-500 ease-in-out"
                      />
                      <span className="text-xs font-bold tracking-[0.06em] uppercase text-[#0F172A]/75 dark:text-slate-200 transition-colors duration-500 ease-in-out">
                        {group.label}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {group.items.map((tech) => {
                        const TechIcon = tech.icon
                        return (
                          <div
                            key={tech.name}
                            aria-label={tech.name}
                            title={tech.name}
                            tabIndex={0}
                            className="group/tech relative inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl border border-blue-200/70 bg-gradient-to-br from-white/95 via-blue-50/60 to-sky-100/50 shadow-[0_4px_12px_-3px_rgba(37,99,235,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] hover:border-blue-400/70 hover:bg-white hover:-translate-y-0.5 hover:scale-105 dark:border-white/15 dark:bg-white/10 dark:bg-none dark:shadow-[0_4px_12px_-3px_rgba(2,6,23,0.48),inset_0_1px_0_rgba(255,255,255,0.1)] dark:hover:border-white/15 dark:hover:bg-white/15 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                          >
                            <TechIcon
                              className={`h-5 w-5 sm:h-[22px] sm:w-[22px] ${tech.color} transition-transform duration-300 group-hover/tech:scale-110`}
                              aria-hidden="true"
                            />
                            <span
                              role="tooltip"
                              className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-all duration-200 group-hover/tech:opacity-100 group-focus-visible/tech:opacity-100 dark:bg-white dark:text-slate-900 z-20"
                            >
                              {tech.name}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
