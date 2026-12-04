import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Award, Briefcase, Compass, GraduationCap } from 'lucide-react'
import { EXPERIENCE_CATEGORIES, EXPERIENCES } from '../data/experiences'

function getExperienceIcon(item) {
  if (item.type === 'Internship') return Briefcase
  return item.programKind === 'cohort' ? GraduationCap : Award
}

/**
 * Experience & Programs Section — Filterable 3-column grid of compact cards.
 */
export default function Experience() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredExperiences =
    activeCategory === 'All'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.type === activeCategory)

  return (
    <section id="experience" className="relative w-full overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-8 -left-24 h-[290px] w-[460px] rounded-full bg-blue-500/15 blur-[110px] dark:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-10 -right-24 h-[320px] w-[500px] rounded-full bg-sky-300/25 blur-[115px] dark:hidden"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-white/85 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] uppercase text-blue-600 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70 dark:text-sky-400 transition-colors duration-500 ease-in-out">
            <Compass size={13} strokeWidth={2.3} />
            <span>JOURNEY &amp; MILESTONES</span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-tight text-slate-950 dark:text-white transition-colors duration-500 ease-in-out">
            Experience &amp; Programs
          </h2>

          <div
            role="tablist"
            aria-label="Filter experience by type"
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-blue-200/70 bg-white/85 p-1.5 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/65 transition-colors duration-500 ease-in-out"
          >
            {EXPERIENCE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className="relative rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  {isActive && (
                    <motion.span
                      layoutId="experience-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-blue-600 shadow-md shadow-blue-600/25 dark:bg-blue-500"
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors duration-200 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {category}
                  </span>
                </button>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          layout
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredExperiences.map((item, index) => {
              const Icon = getExperienceIcon(item)
              const isInternship = item.type === 'Internship'

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative isolate overflow-hidden flex flex-col justify-between rounded-2xl border border-blue-200/70 bg-gradient-to-br from-white/90 via-blue-50/50 to-sky-100/40 p-5 shadow-[0_8px_30px_rgba(37,99,235,0.06)] backdrop-blur-md hover:-translate-y-1 hover:border-blue-400/70 hover:shadow-[0_16px_36px_-10px_rgba(37,99,235,0.16)] dark:border-slate-800 dark:bg-slate-900/60 dark:bg-none dark:hover:border-sky-400/50 dark:shadow-[0_10px_30px_-10px_rgba(2,6,23,0.65)] transition-all duration-300"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 -z-10 w-40 h-40 rounded-full bg-blue-400/15 blur-3xl dark:hidden"
                  />
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wide ${
                          isInternship
                            ? 'border-blue-200/80 bg-blue-50 text-blue-700 dark:border-sky-400/25 dark:bg-blue-500/15 dark:text-sky-300'
                            : 'border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-300'
                        }`}
                      >
                        {item.type}
                      </span>

                      <span className="text-right text-xs font-medium text-slate-500 dark:text-slate-400">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-semibold text-base leading-snug text-slate-950 group-hover:text-blue-600 dark:text-white dark:group-hover:text-sky-400 transition-colors duration-300">
                      {item.title}
                    </h3>

                    <div className="mt-1.5 flex items-start gap-2 text-sm font-medium text-blue-600 dark:text-sky-400 transition-colors duration-500 ease-in-out">
                      <Icon
                        size={15}
                        strokeWidth={2.1}
                        className="mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item.organization}</span>
                    </div>
                  </div>

                  <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400 transition-colors duration-500 ease-in-out">
                    {item.summary}
                  </p>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
