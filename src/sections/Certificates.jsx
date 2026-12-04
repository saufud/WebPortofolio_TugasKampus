import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Award, BadgeCheck, Calendar, Maximize2, X } from 'lucide-react'
import CardStack from '../components/ui/CardStack'
import { CERTIFICATES } from '../data/certificates'

/**
 * Certificates Section — Interactive Card Deck Stack (left) paired with
 * active credential details (right) and a full-resolution Lightbox Modal Preview.
 */
export default function Certificates() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [previewCert, setPreviewCert] = useState(null)

  const total = CERTIFICATES.length
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0
  const activeCert = CERTIFICATES[safeIndex]

  useEffect(() => {
    if (!previewCert) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPreviewCert(null)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [previewCert])

  return (
    <section id="certificates" className="relative w-full overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-12 -right-24 h-[300px] w-[480px] rounded-full bg-sky-300/25 blur-[110px] dark:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-12 -left-24 h-[320px] w-[500px] rounded-full bg-blue-400/20 blur-[120px] dark:hidden"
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
            <Award size={13} strokeWidth={2.3} />
            <span>CREDENTIALS &amp; RECOGNITIONS</span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] leading-tight text-slate-950 dark:text-white transition-colors duration-500 ease-in-out">
            Certificates &amp; Awards
          </h2>

          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 transition-colors duration-500 ease-in-out">
            National competency certifications, competitive cohort graduations, and specialized
            AI &amp; web engineering credentials.
          </p>
        </motion.div>

        {activeCert && (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <CardStack
                items={CERTIFICATES}
                activeIndex={safeIndex}
                onChangeIndex={setActiveIndex}
                onActiveCardClick={(cert) => setPreviewCert(cert)}
                aspectClass="aspect-[4/3]"
                imageFit="contain"
                cardClassName="bg-slate-50 p-2 sm:p-3 dark:bg-slate-900"
              />
            </motion.div>

            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCert.id}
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
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-50 px-3 py-1 text-[11px] font-bold tracking-wide text-blue-700 dark:border-sky-400/25 dark:bg-blue-500/15 dark:text-sky-300">
                      <BadgeCheck size={13} />
                      <span>{activeCert.issuer}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <Calendar size={12} />
                      <span>{activeCert.period}</span>
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl sm:text-2xl font-extrabold tracking-tight leading-snug text-slate-950 dark:text-white transition-colors duration-500 ease-in-out">
                    {activeCert.title}
                  </h3>

                  {activeCert.credentialId && (
                    <p className="mt-2 font-mono text-xs font-medium text-blue-600 dark:text-sky-400">
                      Credential ID: {activeCert.credentialId}
                    </p>
                  )}

                  {activeCert.description && (
                    <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 transition-colors duration-500 ease-in-out">
                      {activeCert.description}
                    </p>
                  )}

                  <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(activeCert)}
                      className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <Maximize2 size={15} strokeWidth={2.2} />
                      <span>Preview Certificate</span>
                    </button>

                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Click card to enlarge
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {previewCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={previewCert.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-w-5xl flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="absolute -top-3 -right-3 sm:top-3 sm:right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-slate-950/80 text-white shadow-lg backdrop-blur-md hover:bg-blue-600 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X size={18} strokeWidth={2.2} />
              </button>

              <img
                src={previewCert.image}
                alt={previewCert.title}
                loading="lazy"
                decoding="async"
                className="max-h-[85vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl ring-1 ring-white/15"
              />

              <div className="mt-3 text-center">
                <p className="text-sm sm:text-base font-semibold text-white">
                  {previewCert.title}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-300">
                  {previewCert.issuer} · {previewCert.period}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
