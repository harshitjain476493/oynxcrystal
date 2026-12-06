import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { ANNOUNCEMENTS } from '../../config/site'

export default function AnnouncementBar() {
  const [i, setI] = useState(0)
  const n = ANNOUNCEMENTS.length

  useEffect(() => {
    if (n < 2) return
    const t = setInterval(() => setI((x) => (x + 1) % n), 5000)
    return () => clearInterval(t)
  }, [n])

  if (!n) return null

  return (
    <div className="relative bg-ink text-ivory">
      <div className="container-luxe flex h-9 items-center justify-between gap-2">
        <button
          type="button"
          aria-label="Previous announcement"
          onClick={() => setI((x) => (x - 1 + n) % n)}
          className="grid h-8 w-8 place-items-center text-ivory/50 transition hover:text-ivory"
        >
          <ChevronLeft size={14} />
        </button>
        <div className="relative h-full flex-1 overflow-hidden" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <m.p
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 flex items-center justify-center truncate text-center text-[10.5px] tracking-[0.2em] uppercase sm:text-[11px]"
            >
              {ANNOUNCEMENTS[i]}
            </m.p>
          </AnimatePresence>
        </div>
        <button
          type="button"
          aria-label="Next announcement"
          onClick={() => setI((x) => (x + 1) % n)}
          className="grid h-8 w-8 place-items-center text-ivory/50 transition hover:text-ivory"
        >
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  )
}
