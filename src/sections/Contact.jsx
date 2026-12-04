import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import {
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react'
import { FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'

const CONTACT_EMAIL = 'ufudjeff8@gmail.com'
const WHATSAPP_NUMBER = '6285719965709'
const WHATSAPP_DISPLAY = '+62 857-1996-5709'

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/saufud-alehan-1b227a318/',
    icon: FaLinkedinIn,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/saufud',
    icon: FaGithub,
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/saufuddd',
    icon: FaInstagram,
  },
]

/**
 * Contact Section — Direct contact cards + WhatsApp message builder form.
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    sender: '',
    subject: '',
    message: '',
  })
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const [sentNotice, setSentNotice] = useState(false)
  const copyTimerRef = useRef(null)
  const sentTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
      if (sentTimerRef.current) clearTimeout(sentTimerRef.current)
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = CONTACT_EMAIL
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'absolute'
      textarea.style.left = '-9999px'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }

    setCopied(true)
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    copyTimerRef.current = setTimeout(() => setCopied(false), 2000)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedName = formData.name.trim()
    const trimmedSender = formData.sender.trim()
    const trimmedSubject = formData.subject.trim()
    const trimmedMessage = formData.message.trim()

    if (!trimmedName || !trimmedMessage) {
      setError('Mohon isi Nama Lengkap dan Pesan terlebih dahulu.')
      return
    }

    const introLine = trimmedSender
      ? `Halo Saufud, perkenalkan saya ${trimmedName} (${trimmedSender}).`
      : `Halo Saufud, perkenalkan saya ${trimmedName}.`
    const subjectLine = `Subjek: ${trimmedSubject || 'Diskusi & Kolaborasi'}`
    const formattedMessage = `${introLine}\n${subjectLine}\n\n${trimmedMessage}`

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      formattedMessage
    )}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setError('')
    setSentNotice(true)
    if (sentTimerRef.current) clearTimeout(sentTimerRef.current)
    sentTimerRef.current = setTimeout(() => setSentNotice(false), 3000)
  }

  return (
    <section id="contact" className="relative w-full overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-4 -left-24 h-[300px] w-[460px] rounded-full bg-blue-400/20 blur-[110px] dark:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 -right-24 h-[340px] w-[520px] rounded-full bg-indigo-300/15 blur-[120px] dark:hidden"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-white/85 px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] uppercase text-blue-600 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70 dark:text-sky-400 transition-colors duration-500 ease-in-out">
              <Sparkles size={13} strokeWidth={2.3} />
              <span>GET IN TOUCH</span>
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.45rem] font-extrabold tracking-[-0.03em] leading-[1.14] text-slate-950 dark:text-white transition-colors duration-500 ease-in-out">
              Let&apos;s Build Something Great Together
            </h2>

            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 transition-colors duration-500 ease-in-out">
              Terbuka untuk peluang magang, kolaborasi proyek full-stack, maupun diskusi
              pengembangan web &amp; AI.
            </p>

            <div className="mt-7 space-y-3.5">
              <div className="relative isolate overflow-hidden flex items-center justify-between gap-3 rounded-2xl border border-blue-200/70 hover:border-blue-400/70 bg-gradient-to-br from-white/90 via-blue-50/50 to-sky-100/40 p-4 shadow-[0_8px_30px_rgba(37,99,235,0.06)] backdrop-blur-md dark:border-slate-800 dark:hover:border-slate-800 dark:bg-slate-900/60 dark:bg-none transition-colors duration-500 ease-in-out">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 -z-10 w-40 h-40 rounded-full bg-blue-400/15 blur-3xl dark:hidden"
                />
                <div className="relative flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100/80 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400">
                    <Mail size={18} strokeWidth={2.1} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="block truncate text-sm font-semibold text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-sky-400 transition-colors"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    copied
                      ? 'border-emerald-500/40 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300'
                      : 'border-blue-200/80 bg-white/80 text-slate-700 hover:border-blue-500/50 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-sky-300'
                  }`}
                >
                  {copied ? <Check size={13} strokeWidth={2.4} /> : <Copy size={13} />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer noopener"
                className="group relative isolate overflow-hidden flex items-center justify-between gap-3 rounded-2xl border border-blue-200/70 bg-gradient-to-br from-white/90 via-blue-50/50 to-sky-100/40 p-4 shadow-[0_8px_30px_rgba(37,99,235,0.06)] backdrop-blur-md hover:-translate-y-0.5 hover:border-blue-400/70 dark:border-slate-800 dark:bg-slate-900/60 dark:bg-none dark:hover:border-sky-400/50 transition-all duration-300"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 -z-10 w-40 h-40 rounded-full bg-blue-400/15 blur-3xl dark:hidden"
                />
                <div className="relative flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100/80 text-blue-600 group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/15 dark:text-sky-400 dark:group-hover:bg-blue-600 dark:group-hover:text-white transition-colors">
                    <MessageCircle size={18} strokeWidth={2.1} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      WhatsApp
                    </p>
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {WHATSAPP_DISPLAY}
                    </p>
                  </div>
                </div>
                <span className="relative text-xs font-semibold text-blue-600 dark:text-sky-400">
                  Chat &rarr;
                </span>
              </a>

              <div className="relative isolate overflow-hidden flex items-center gap-3.5 rounded-2xl border border-blue-200/70 hover:border-blue-400/70 bg-gradient-to-br from-white/90 via-blue-50/50 to-sky-100/40 p-4 shadow-[0_8px_30px_rgba(37,99,235,0.06)] backdrop-blur-md dark:border-slate-800 dark:hover:border-slate-800 dark:bg-slate-900/60 dark:bg-none transition-colors duration-500 ease-in-out">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 -z-10 w-40 h-40 rounded-full bg-blue-400/15 blur-3xl dark:hidden"
                />
                <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100/80 text-blue-600 dark:bg-blue-500/15 dark:text-sky-400">
                  <MapPin size={18} strokeWidth={2.1} />
                </span>
                <div className="relative">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Serang, Banten, Indonesia
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Socials
              </span>
              <div className="h-px w-6 bg-blue-200/70 dark:bg-slate-800" />
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = item.icon
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={item.name}
                      title={item.name}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-200/70 bg-white/90 text-slate-700 shadow-sm hover:-translate-y-0.5 hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative isolate overflow-hidden rounded-2xl border border-blue-200/70 hover:border-blue-400/70 bg-gradient-to-br from-white/90 via-blue-50/50 to-sky-100/40 p-6 sm:p-8 shadow-[0_8px_30px_rgba(37,99,235,0.06)] backdrop-blur-md dark:border-slate-800 dark:hover:border-slate-800 dark:bg-slate-900/60 dark:bg-none dark:shadow-[0_18px_46px_-14px_rgba(2,6,23,0.75)] transition-colors duration-500 ease-in-out"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 -z-10 w-40 h-40 rounded-full bg-blue-400/15 blur-3xl dark:hidden"
              />
              <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                  >
                    Nama Lengkap <span className="text-blue-600 dark:text-sky-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nama lengkap Anda"
                    className="mt-2 w-full rounded-xl border border-blue-200/70 bg-blue-50/40 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 dark:border-slate-800 dark:bg-slate-950/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-950/80 dark:focus:ring-sky-400/15 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-sender"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                  >
                    Email / Instansi
                  </label>
                  <input
                    id="contact-sender"
                    name="sender"
                    type="text"
                    value={formData.sender}
                    onChange={handleChange}
                    placeholder="email@instansi.com / Perusahaan"
                    className="mt-2 w-full rounded-xl border border-blue-200/70 bg-blue-50/40 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 dark:border-slate-800 dark:bg-slate-950/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-950/80 dark:focus:ring-sky-400/15 transition-colors"
                  />
                </div>
              </div>

              <div className="relative mt-4 sm:mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                >
                  Subjek / Topik
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship Opportunity / Project Collaboration"
                  className="mt-2 w-full rounded-xl border border-blue-200/70 bg-blue-50/40 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 dark:border-slate-800 dark:bg-slate-950/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-950/80 dark:focus:ring-sky-400/15 transition-colors"
                />
              </div>

              <div className="relative mt-4 sm:mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wide text-slate-700 dark:text-slate-300"
                >
                  Pesan <span className="text-blue-600 dark:text-sky-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tuliskan detail peluang magang, kolaborasi proyek, atau pesan Anda..."
                  className="mt-2 w-full resize-y rounded-xl border border-blue-200/70 bg-blue-50/40 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 dark:border-slate-800 dark:bg-slate-950/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-950/80 dark:focus:ring-sky-400/15 transition-colors"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-3 text-xs font-medium text-rose-600 dark:text-rose-400"
                >
                  {error}
                </p>
              )}

              {sentNotice && (
                <p
                  role="status"
                  className="mt-3 text-xs font-medium text-emerald-600 dark:text-emerald-400"
                >
                  Mengalihkan pesan ke WhatsApp...
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pesan akan diformat otomatis ke WhatsApp.
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <Send size={15} strokeWidth={2.2} />
                  <span>Send via WhatsApp</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
