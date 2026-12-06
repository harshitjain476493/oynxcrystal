import { useId, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Plus } from 'lucide-react'
import { cn } from '../../utils/cn'

export function AccordionItem({ title, children, defaultOpen = false, titleClass = '' }) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  return (
    <div className="border-b border-line">
      <h3 className="font-sans">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className={cn('flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left', titleClass || 'text-[12px] font-medium uppercase tracking-[0.18em] text-ink')}
        >
          {title}
          <Plus size={16} strokeWidth={1.4} className={cn('shrink-0 transition-transform duration-300', open && 'rotate-45')} />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-[14.5px] leading-relaxed text-muted">{children}</div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
