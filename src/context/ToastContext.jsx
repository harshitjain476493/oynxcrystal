import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { Check, Info, X } from 'lucide-react'
import { Link } from 'react-router-dom'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const idRef = useRef(0)

  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), [])

  const toast = useCallback(
    (message, opts = {}) => {
      const id = ++idRef.current
      setToasts((t) => [...t.slice(-2), { id, message, ...opts }])
      setTimeout(() => dismiss(id), opts.duration ?? 3200)
    },
    [dismiss],
  )

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 top-3 z-[90] flex flex-col items-center gap-2 px-4 sm:top-auto sm:bottom-6 sm:left-6 sm:right-auto sm:items-start"
      >
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <m.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
              className="pointer-events-auto flex w-full max-w-sm items-center gap-3 border border-line bg-ink px-4 py-3 text-sm text-ivory shadow-lift"
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/20 text-gold-light">
                {t.type === 'info' ? <Info size={14} /> : <Check size={14} />}
              </span>
              <span className="flex-1 leading-snug">{t.message}</span>
              {t.action && (
                <Link
                  to={t.action.to}
                  onClick={() => dismiss(t.id)}
                  className="shrink-0 text-xs uppercase tracking-[0.16em] text-gold-light underline-offset-4 hover:underline"
                >
                  {t.action.label}
                </Link>
              )}
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss notification"
                className="-mr-1 grid h-7 w-7 shrink-0 place-items-center text-ivory/60 hover:text-ivory"
              >
                <X size={14} />
              </button>
            </m.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
