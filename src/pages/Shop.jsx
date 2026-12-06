import { useCallback, useMemo, useState } from 'react'
import { useNavigate, useParams, useSearchParams, Link } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react'
import Seo from '../components/Seo'
import Breadcrumbs from '../components/Breadcrumbs'
import FilterSidebar from '../components/FilterSidebar'
import ProductGrid from '../components/product/ProductGrid'
import { products } from '../data/products'
import { categories, getCategory } from '../data/categories'
import { filterProducts, PRICE_RANGES, SORT_OPTIONS } from '../utils/catalogue'
import { useLockBody, useEscape } from '../hooks/useLockBody'
import NotFound from './NotFound'

export default function Shop() {
  const { category: routeCategory } = useParams()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const [drawer, setDrawer] = useState(false)
  useLockBody(drawer)
  useEscape(drawer, () => setDrawer(false))

  const category = routeCategory || params.get('category') || ''
  const cat = category ? getCategory(category) : null

  const filters = {
    q: params.get('q') || '',
    category,
    prices: (params.get('price') || '').split(',').filter(Boolean),
    inStock: params.get('stock') === '1',
    onSale: params.get('sale') === '1',
    sort: params.get('sort') || 'featured',
  }

  const results = useMemo(
    () => filterProducts(products, filters),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [params.toString(), category],
  )

  const update = useCallback(
    (mutate) => {
      const next = new URLSearchParams(params)
      mutate(next)
      setParams(next, { replace: true, preventScrollReset: true })
    },
    [params, setParams],
  )

  const setCategory = (slug) => {
    const next = new URLSearchParams(params)
    next.delete('category')
    const qs = next.toString()
    navigate(`${slug ? `/collections/${slug}` : '/shop'}${qs ? `?${qs}` : ''}`, { preventScrollReset: true })
  }
  const togglePrice = (v) =>
    update((n) => {
      const set = new Set(filters.prices)
      set.has(v) ? set.delete(v) : set.add(v)
      set.size ? n.set('price', [...set].join(',')) : n.delete('price')
    })
  const setFlag = (key, on) => update((n) => (on ? n.set(key === 'inStock' ? 'stock' : 'sale', '1') : n.delete(key === 'inStock' ? 'stock' : 'sale')))
  const setSort = (v) => update((n) => (v === 'featured' ? n.delete('sort') : n.set('sort', v)))
  const setQuery = (v) => update((n) => (v ? n.set('q', v) : n.delete('q')))
  const clearAll = () => navigate('/shop')

  const activeCount = (category ? 1 : 0) + filters.prices.length + (filters.inStock ? 1 : 0) + (filters.onSale ? 1 : 0) + (filters.q ? 1 : 0)

  if (routeCategory && !cat) return <NotFound />

  const chips = [
    filters.q && { label: `“${filters.q}”`, clear: () => setQuery('') },
    cat && { label: cat.name, clear: () => setCategory('') },
    ...filters.prices.map((v) => ({ label: PRICE_RANGES.find((r) => r.value === v)?.label, clear: () => togglePrice(v) })),
    filters.inStock && { label: 'In stock', clear: () => setFlag('inStock', false) },
    filters.onSale && { label: 'On offer', clear: () => setFlag('onSale', false) },
  ].filter(Boolean)

  const sidebarProps = { filters, setCategory, togglePrice, setFlag, clearAll, activeCount }
  const title = cat ? cat.name : filters.q ? `Search: ${filters.q}` : 'Shop all jewellery'

  return (
    <>
      <Seo
        title={cat ? cat.name : 'Shop All'}
        description={cat ? `${cat.description} Shop ${cat.name.toLowerCase()} at ONYX CRYSTALS and order on WhatsApp.` : 'Shop necklaces, earrings, bracelets, jewellery sets and gift hampers from ONYX CRYSTALS.'}
        path={cat ? `/collections/${cat.slug}` : '/shop'}
      />
      <div className="border-b border-line bg-porcelain">
        <div className="container-luxe py-10 lg:py-16">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shop', to: cat ? '/shop' : undefined }, ...(cat ? [{ label: cat.name }] : [])]} />
          <h1 className="display mt-5 text-[44px] sm:text-[60px] lg:text-[72px]">{title}</h1>
          <p className="mt-3 max-w-xl text-[15.5px] text-muted">
            {cat ? cat.description : 'Delicate crystal jewellery, minimal designs and elegant pieces for daily wear, gifting and special moments.'}
          </p>
          {/* Category pills */}
          <div className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
            <Link to="/shop" className={`shrink-0 border px-4 py-2.5 text-[12px] uppercase tracking-[0.14em] transition ${!category ? 'border-ink bg-ink text-ivory' : 'border-line text-charcoal hover:border-ink'}`}>
              All
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                to={`/collections/${c.slug}`}
                className={`shrink-0 border px-4 py-2.5 text-[12px] uppercase tracking-[0.14em] transition ${category === c.slug ? 'border-ink bg-ink text-ivory' : 'border-line text-charcoal hover:border-ink'}`}
              >
                {c.shortName}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="container-luxe py-8 lg:py-12">
        <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-14">
          <aside className="hidden lg:block" aria-label="Filters">
            <div className="sticky top-28">
              <ShopSearch value={filters.q} onChange={setQuery} />
              <FilterSidebar {...sidebarProps} />
            </div>
          </aside>

          <div>
            {/* Toolbar */}
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-line pb-5">
              <button type="button" onClick={() => setDrawer(true)} className="inline-flex min-h-11 items-center gap-2 border border-line px-4 text-[12px] uppercase tracking-[0.16em] lg:hidden">
                <SlidersHorizontal size={15} strokeWidth={1.4} />
                Filter{activeCount > 0 && <span className="tabular-nums">({activeCount})</span>}
              </button>
              <p className="hidden text-[13px] text-muted lg:block" aria-live="polite">
                {results.length} {results.length === 1 ? 'piece' : 'pieces'}
              </p>
              <label className="relative inline-flex items-center">
                <span className="sr-only">Sort products</span>
                <span className="mr-2 hidden text-[12px] uppercase tracking-[0.16em] text-subtle sm:inline">Sort</span>
                <select
                  value={filters.sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="min-h-11 cursor-pointer appearance-none border border-line bg-transparent py-2 pr-10 pl-4 text-[13px] text-ink outline-none focus:border-ink"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute right-3.5 text-muted" />
              </label>
            </div>

            <p className="mb-5 text-[13px] text-muted lg:hidden" aria-live="polite">
              {results.length} {results.length === 1 ? 'piece' : 'pieces'}
            </p>

            {chips.length > 0 && (
              <div className="mb-8 flex flex-wrap items-center gap-2">
                {chips.map((c) => (
                  <button key={c.label} type="button" onClick={c.clear} className="inline-flex min-h-9 items-center gap-2 bg-cream px-3 text-[12.5px] text-charcoal transition hover:bg-sand">
                    {c.label} <X size={13} strokeWidth={1.6} />
                  </button>
                ))}
                <button type="button" onClick={clearAll} className="ml-1 text-[12px] uppercase tracking-[0.14em] text-gold-dark link-underline">
                  Clear all
                </button>
              </div>
            )}

            {results.length ? (
              <ProductGrid products={results} columns={3} />
            ) : (
              <div className="flex flex-col items-center border border-dashed border-beige px-6 py-20 text-center">
                <Search size={30} strokeWidth={1} className="text-gold" />
                <h2 className="mt-5 text-[30px]">No pieces found</h2>
                <p className="mt-2 max-w-sm text-[14.5px] text-muted">
                  {filters.q ? `We couldn’t find anything for “${filters.q}”. ` : ''}Try a different search or remove a filter.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button type="button" onClick={clearAll} className="btn-primary">Clear filters</button>
                  <Link to="/contact" className="btn-outline">Ask us on WhatsApp</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {drawer && (
          <m.div className="fixed inset-0 z-[72] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-ink/40" onClick={() => setDrawer(false)} />
            <m.div
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'tween', ease: [0.22, 1, 0.36, 1], duration: 0.4 }}
              className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col bg-ivory"
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
                <h2 className="font-serif text-[24px]">Filter & search</h2>
                <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="-mr-2 grid h-11 w-11 place-items-center">
                  <X size={21} strokeWidth={1.4} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-6">
                <ShopSearch value={filters.q} onChange={setQuery} />
                <FilterSidebar {...sidebarProps} />
              </div>
              <div className="pb-safe shrink-0 border-t border-line px-5 pt-4">
                <button type="button" onClick={() => setDrawer(false)} className="btn-primary w-full">
                  Show {results.length} {results.length === 1 ? 'piece' : 'pieces'}
                </button>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}

function ShopSearch({ value, onChange }) {
  const [draft, setDraft] = useState(value)
  const [prev, setPrev] = useState(value)
  if (prev !== value) {
    setPrev(value)
    setDraft(value)
  }
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        onChange(draft.trim())
      }}
      className="mb-8 flex items-center border-b border-ink/70"
    >
      <label htmlFor="shop-search" className="sr-only">Search the shop</label>
      <input
        id="shop-search"
        value={draft}
        onChange={(e) => {
          setDraft(e.target.value)
          if (!e.target.value) onChange('')
        }}
        placeholder="Search"
        enterKeyHint="search"
        className="min-h-11 min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-subtle"
      />
      <button type="submit" aria-label="Search" className="grid h-11 w-10 place-items-center text-ink">
        <Search size={17} strokeWidth={1.4} />
      </button>
    </form>
  )
}
