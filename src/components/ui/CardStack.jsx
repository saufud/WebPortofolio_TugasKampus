import { useRef } from 'react'
import { motion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const STACK_TRANSFORMS = [
  { scale: 1, x: 0, y: 0, rotate: 0, opacity: 1, zIndex: 40 },
  { scale: 0.95, x: 14, y: 10, rotate: 2.2, opacity: 0.92, zIndex: 30 },
  { scale: 0.9, x: 26, y: 20, rotate: 4.2, opacity: 0.78, zIndex: 20 },
  { scale: 0.85, x: 36, y: 28, rotate: 6, opacity: 0.56, zIndex: 10 },
]

/**
 * Reusable interactive Card Deck Stack (manual drag/swipe + Prev/Next controls, zero auto-slide).
 */
export default function CardStack({
  items = [],
  activeIndex = 0,
  onChangeIndex,
  onActiveCardClick,
  aspectClass = 'aspect-[16/10]',
  imageFit = 'cover',
  cardClassName = '',
}) {
  const wasDraggedRef = useRef(false)
  const total = items.length

  if (total === 0) {
    return null
  }

  const safeIndex = ((activeIndex % total) + total) % total
  const visibleCount = Math.min(total, STACK_TRANSFORMS.length)

  const handleNext = () => {
    if (total <= 1) return
    onChangeIndex?.((safeIndex + 1) % total)
  }

  const handlePrev = () => {
    if (total <= 1) return
    onChangeIndex?.((safeIndex - 1 + total) % total)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      handleNext()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      handlePrev()
    }
  }

  // Render from back to front so DOM paint order matches stack depth cleanly
  const offsets = Array.from({ length: visibleCount }, (_, idx) => visibleCount - 1 - idx)

  return (
    <div
      className="w-full select-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label="Interactive card deck"
    >
      <div
        className={`relative w-full ${
          total > 1 ? 'pr-4 sm:pr-9 pb-6 sm:pb-8' : ''
        }`}
      >
        <div className={`relative w-full ${aspectClass}`}>
          {offsets.map((offset) => {
            const itemIndex = (safeIndex + offset) % total
            const item = items[itemIndex]
            const isTop = offset === 0
            const slot = STACK_TRANSFORMS[offset]
            const fitMode = item.imageFit || imageFit

            return (
              <motion.div
                key={item.id}
                style={{
                  zIndex: slot.zIndex,
                  transformOrigin: 'center bottom',
                }}
                initial={false}
                animate={{
                  scale: slot.scale,
                  x: slot.x,
                  y: slot.y,
                  rotate: slot.rotate,
                  opacity: slot.opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 290,
                  damping: 26,
                }}
                drag={isTop && total > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.55}
                whileDrag={isTop ? { scale: 1.02, rotate: -1.5, cursor: 'grabbing' } : undefined}
                onDragStart={() => {
                  if (isTop) wasDraggedRef.current = false
                }}
                onDrag={(_, info) => {
                  if (isTop && Math.abs(info.offset.x) > 8) {
                    wasDraggedRef.current = true
                  }
                }}
                onDragEnd={(_, info) => {
                  if (!isTop || total <= 1) return
                  if (info.offset.x < -65 || info.velocity.x < -420) {
                    wasDraggedRef.current = true
                    handleNext()
                  } else if (info.offset.x > 65 || info.velocity.x > 420) {
                    wasDraggedRef.current = true
                    handlePrev()
                  }
                }}
                onClick={() => {
                  if (!isTop) return
                  if (wasDraggedRef.current) {
                    wasDraggedRef.current = false
                    return
                  }
                  onActiveCardClick?.(item, itemIndex)
                }}
                className={`absolute inset-0 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_18px_45px_-14px_rgba(15,23,42,0.18)] dark:border-slate-700/80 dark:bg-slate-900 dark:shadow-[0_22px_50px_-14px_rgba(2,6,23,0.85)] ${
                  isTop && total > 1
                    ? onActiveCardClick
                      ? 'cursor-pointer'
                      : 'cursor-grab active:cursor-grabbing'
                    : isTop && onActiveCardClick
                      ? 'cursor-pointer'
                      : 'pointer-events-none'
                } ${cardClassName}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className={`h-full w-full ${
                    fitMode === 'contain' ? 'object-contain' : 'object-cover'
                  } pointer-events-none`}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5 dark:ring-white/10"
                />
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrev}
            disabled={total <= 1}
            aria-label="Previous card"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-700 shadow-sm hover:border-blue-500/50 hover:bg-blue-600 hover:text-white disabled:opacity-40 disabled:pointer-events-none dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <ChevronLeft size={18} strokeWidth={2.2} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={total <= 1}
            aria-label="Next card"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-700 shadow-sm hover:border-blue-500/50 hover:bg-blue-600 hover:text-white disabled:opacity-40 disabled:pointer-events-none dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-sky-400/50 dark:hover:bg-blue-600 dark:hover:text-white transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <ChevronRight size={18} strokeWidth={2.2} />
          </button>

          {total > 1 && (
            <span className="hidden sm:inline-block ml-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              Drag card or use arrows
            </span>
          )}
        </div>

        <div className="inline-flex items-baseline gap-1 rounded-full border border-slate-200/80 bg-white/85 px-3.5 py-1.5 font-mono text-xs font-semibold tabular-nums text-slate-800 shadow-sm dark:border-slate-800 dark:bg-slate-900/75 dark:text-slate-200">
          <span className="text-blue-600 dark:text-sky-400">
            {String(safeIndex + 1).padStart(2, '0')}
          </span>
          <span className="text-slate-400 dark:text-slate-500">/</span>
          <span>{String(total).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  )
}
