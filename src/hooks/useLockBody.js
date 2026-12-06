import { useEffect } from 'react'

/** Prevent background scrolling while a drawer/modal is open. */
export function useLockBody(locked) {
  useEffect(() => {
    if (!locked) return
    const { overflow, paddingRight } = document.body.style
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    return () => {
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
    }
  }, [locked])
}

/** Close on Escape. */
export function useEscape(active, onEscape) {
  useEffect(() => {
    if (!active) return
    const fn = (e) => e.key === 'Escape' && onEscape()
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [active, onEscape])
}
