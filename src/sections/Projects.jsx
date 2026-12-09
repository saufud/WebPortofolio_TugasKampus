import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2, ExternalLink, FolderGit2, GraduationCap, Tag, Users } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import CardStack from '../components/ui/CardStack'
import { PROJECTS } from '../data/projects'

/**
 * Projects Section — Dynamic category filter + interactive Card Deck Stack
 * paired with synchronized active project details.
 */
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState(0)

  const categories = useMemo(() => {
    const unique = new Set()
    PROJECTS.forEach((project) => {
      const tags = project.filterTags?.length ? project.filterTags : [project.category]
      tags.forEach((tag) => {
        if (tag) unique.add(tag)
      })
    })
    return ['All', ...unique]
  }, [])

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS
    return PROJECTS.filter((project) => {
      const tags = project.filterTags?.length ? project.filterTags : [project.category]
      return tags.includes(activeCategory)
    })
  }, [activeCategory])

  const safeIndex =
    filteredProjects.length > 0 ? Math.min(activeIndex, filteredProjects.length - 1) : 0
  const activeProject = filteredProjects[safeIndex]

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    setActiveIndex(0)
  }

  return (
    <section id="projects" className="relative w-full overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-10 -right-24 h-[300px] w-[480px] rounded-full bg-blue-400/20 blur-[110px] dark:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-12 -left-24 h-[340px] w-[520px] rounded-full bg-indigo-300/15 blur-[120px] dark:hidden"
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
            <FolderGit2 size={13} strokeWidth={2.3} />
            <span>SELECTED WORKS</span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-tight text-slate-950 dark:text-white transition-colors duration-500 ease-in-out">
            Featured Projects
          </h2>

          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 transition-colors duration-500 ease-in-out">
            A collection of full-stack applications, backend APIs, and AI-integrated web
            experiences.
          </p>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-blue-200/70 bg-white/85 p-1.5 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/65 transition-colors duration-500 ease-in-out"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className="relative rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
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

        {activeProject && (
          <div className="mt-12 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 order-2 lg:order-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative isolate overflow-hidden rounded-3xl border border-blue-200/70 hover:border-blue-400/70 bg-gradient-to-br from-white/90 via-blue-50/50 to-sky-100/40 p-6 sm:p-7 shadow-[0_8px_30px_rgba(37,99,235,0.06)] backdrop-blur-md dark:border-slate-800 dark:hover:border-slate-800 dark:bg-slate-900/65 dark:bg-none dark:shadow-[0_16px_42px_-14px_rgba(2,6,23,0.75)] transition-colors duration-500 ease-in-out"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 -z-10 w-40 h-40 rounded-full bg-blue-400/15 blur-3xl dark:hidden"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-blue-200/80 bg-blue-50 px-3 py-1 text-[11px] font-bold tracking-wide uppercase text-blue-700 dark:border-sky-400/25 dark:bg-blue-500/15 dark:text-sky-300">
                      {activeProject.category}
                    </span>
                    {activeProject.period && (
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {activeProject.period}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white transition-colors duration-500 ease-in-out">
                    {activeProject.title}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-sm font-semibold text-blue-600 dark:text-sky-400 transition-colors duration-500 ease-in-out">
                    {activeProject.role}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 transition-colors duration-500 ease-in-out">
                    {activeProject.description}
                  </p>

                  {activeProject.highlights?.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                      {activeProject.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200"
                        >
                          <CheckCircle2
                            size={13}
                            className="shrink-0 text-blue-600 dark:text-sky-400"
                          />
                          <span>{highlight}</span>
                        </span>
                      ))}
                    </div>
                  )}

                  {activeProject.techStack?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {activeProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-full border border-slate-200/80 bg-slate-50/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-200 transition-colors duration-500 ease-in-out"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {(activeProject.liveUrl || activeProject.githubUrl || activeProject.projectType) && (
                    <div className="mt-6 pt-5 flex flex-col gap-3.5 border-t border-slate-100 dark:border-slate-800/80">
                      {(activeProject.liveUrl || activeProject.githubUrl) && (
                        <div className="flex flex-wrap items-center gap-3">
                          {activeProject.liveUrl && (
                            <a
                              href={activeProject.liveUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              title={`Open ${activeProject.title} live demo`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 hover:bg-blue-700 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-600/25 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                            >
                              <ExternalLink size={14} strokeWidth={2.2} />
                              <span>Live Demo</span>
                            </a>
                          )}

                          {activeProject.githubUrl && (
                            <a
                              href={activeProject.githubUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              title={`View ${activeProject.title} source code`}
                              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-slate-50 hover:bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                            >
                              <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Source Code</span>
                            </a>
                          )}
                        </div>
                      )}

                      {activeProject.projectType && (
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                            Project Type
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50 px-3 py-1 text-[11px] font-bold tracking-wide text-indigo-700 dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-300 transition-colors duration-500 ease-in-out">
                            <Tag size={11} strokeWidth={2.3} aria-hidden="true" />
                            <span>{activeProject.projectType}</span>
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 order-1 lg:order-2"
            >
              <CardStack
                items={filteredProjects}
                activeIndex={safeIndex}
                onChangeIndex={setActiveIndex}
                aspectClass="aspect-[16/10]"
                imageFit="cover"
              />
            </motion.div>
            </div>

            <AnimatePresence mode="wait">
              {activeProject.teamMembers?.length > 0 && (
                <motion.div
                  key={`${activeProject.id}-team`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="relative isolate overflow-hidden rounded-3xl border border-blue-200/70 bg-gradient-to-br from-white/90 via-blue-50/45 to-sky-100/35 p-5 sm:p-6 shadow-[0_8px_30px_rgba(37,99,235,0.06)] backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/65 dark:bg-none dark:shadow-[0_16px_42px_-14px_rgba(2,6,23,0.75)] transition-colors duration-500 ease-in-out"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-14 -right-12 -z-10 h-36 w-52 rounded-full bg-blue-400/15 blur-3xl dark:hidden"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-blue-200/80 bg-blue-50 text-blue-600 dark:border-sky-400/25 dark:bg-blue-500/15 dark:text-sky-400">
                        <Users size={15} strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="text-sm sm:text-[15px] font-bold tracking-tight text-slate-950 dark:text-white">
                          Team Collaborators
                        </h4>
                        <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
                          Tim kolaborasi proyek {activeProject.title.split('—')[0].trim()}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-white/85 px-3 py-1 text-[11px] font-bold tracking-wide text-blue-700 dark:border-sky-400/25 dark:bg-slate-800/80 dark:text-sky-300">
                      <span>{activeProject.teamMembers.length} Members</span>
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {activeProject.teamMembers.map((member) => (
                      <div
                        key={`${activeProject.id}-${member.name}`}
                        className={`flex flex-col justify-between rounded-2xl border px-4 py-3.5 transition-all duration-200 ${
                          member.isSelf
                            ? 'border-blue-300/85 bg-blue-50/75 dark:border-sky-400/35 dark:bg-blue-500/10'
                            : 'border-slate-200/80 bg-white/80 hover:border-blue-300/75 dark:border-slate-800/90 dark:bg-slate-950/50 dark:hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-1.5">
                            <p className="truncate text-[13.5px] font-bold tracking-tight text-slate-900 dark:text-white">
                              {member.name}
                            </p>
                            {member.isSelf && (
                              <span className="shrink-0 rounded-full bg-blue-600/12 px-1.5 py-0.5 text-[10px] font-bold leading-none text-blue-700 dark:bg-sky-400/15 dark:text-sky-300">
                                Me
                              </span>
                            )}
                          </div>

                          <span className="shrink-0 rounded-full border border-blue-200/80 bg-blue-50/90 px-2.5 py-0.5 text-[10.5px] font-bold tracking-wide text-blue-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
                            {member.major}
                          </span>
                        </div>

                        <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                          <GraduationCap
                            size={13}
                            className="shrink-0 text-blue-500/80 dark:text-sky-400/80"
                            aria-hidden="true"
                          />
                          <span
                            className="truncate"
                            title={`${member.major} — ${member.university}`}
                          >
                            {member.university}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  )
}
