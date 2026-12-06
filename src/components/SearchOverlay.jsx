import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowRight, Search, X } from 'lucide-react'
import { useUI } from '../context/UIContext'
import { useLockBody, useEscape } from '../hooks/useLockBody'
import { searchProducts } from '../utils/search'
import ProductImage from './product/ProductImage'
import { formatPrice } from '../utils/currency'

const suggestions = ['Pendant', 'Korean earrings', 'Jhumka', 'Bracelet', 'Hamper', 'Tulip']

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUI()
  const [q, setQ] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const close = () => setSearchOpen(false)

  useLockBody(searchOpen)
  useEscape(searchOpen, close)
  useEffect(() => {
    if (searchOpen) {
      setQ('')
      setTimeout(() => inputRef.current?.focus(), 60)
    }
  }, [searchOpen])

  const results = useMemo(() => (q.trim() ? searchProducts(q).slice(0, 6) : []), [q])

  const submit = (e) => {
    e.preventDefault()
    if (!q.trim()) return
    close()
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <AnimatePresence>
      {searchOpen && (
        <m.div className="fixed inset-0 z-[74]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" onClick={close} />
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            initial={{ y: -30 }}
            animate={{ y: 0 }}
            exit={{ y: -30 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[100dvh] overflow-y-auto bg-ivory"
          >
            <div className="container-luxe py-5 sm:py-8">
              <form onSubmit={submit} role="search" className="flex items-center gap-3 border-b border-ink pb-3">
                <Search size={20} strokeWidth={1.4} className="shrink-0 text-gold-dark" />
                <label htmlFor="site-search" className="sr-only">Search products</label>
                <input
                  id="site-search"
                  ref={inputRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search necklaces, earrings, gifts…"
                  autoComplete="off"
                  enterKeyHint="search"
                  className="min-w-0 flex-1 bg-transparent font-serif text-[24px] text-ink outline-none placeholder:text-subtle sm:text-[32px]"
                />
                <button type="button" onClick={close} aria-label="Close search" className="grid h-11 w-11 shrink-0 place-items-center">
                  <X size={22} strokeWidth={1.4} />
                </button>
              </form>

              {!q.trim() && (
                <div className="py-6">
                  <p className="eyebrow mb-4">Popular searches</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((s) => (
                      <button key={s} type="button" onClick={() => setQ(s)} className="min-h-10 border border-line px-4 text-[13px] text-charcoal transition hover:border-ink">
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {q.trim() && (
                <div className="py-6">
                  {results.length ? (
                    <>
                      <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
                        {results.map((p) => (
                          <li key={p.id}>
                            <Link to={`/product/${p.slug}`} onClick={close} className="flex items-center gap-4 py-2 transition hover:opacity-80">
                              <ProductImage src={p.images[0]} alt="" className="h-16 w-16 shrink-0" />
                              <span className="min-w-0 flex-1">
                                <span className="block truncate font-serif text-[18px]">{p.name}</span>
                                <span className="text-[13px] text-muted tabular-nums">{formatPrice(p.price)}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <button type="button" onClick={submit} className="group mt-6 inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.2em]">
                        <span className="link-underline">See all results for “{q.trim()}”</span>
                        <ArrowRight size={14} strokeWidth={1.4} />
                      </button>
                    </>
                  ) : (
                    <p className="text-[15px] text-muted">
                      No pieces match “{q.trim()}”. Try “pendant”, “earrings” or “gift”.
                    </p>
                  )}
                </div>
              )}
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
