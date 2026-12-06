import { Check } from 'lucide-react'
import { categories } from '../data/categories'
import { products } from '../data/products'
import { PRICE_RANGES } from '../utils/catalogue'
import { cn } from '../utils/cn'

function Box({ checked }) {
  return (
    <span className={cn('grid h-[18px] w-[18px] shrink-0 place-items-center border transition', checked ? 'border-ink bg-ink text-ivory' : 'border-beige bg-white/60')}>
      {checked && <Check size={12} strokeWidth={2} />}
    </span>
  )
}

function Group({ title, children }) {
  return (
    <fieldset className="border-b border-line py-6 first:pt-0">
      <legend className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-ink">{title}</legend>
      <div className="space-y-1">{children}</div>
    </fieldset>
  )
}

export default function FilterSidebar({ filters, setCategory, togglePrice, setFlag, clearAll, activeCount }) {
  const count = (slug) => products.filter((p) => p.category === slug).length
  const row = 'flex min-h-10 w-full items-center gap-3 text-left text-[14px] text-charcoal transition hover:text-ink'
  return (
    <div>
      <Group title="Category">
        <button type="button" onClick={() => setCategory('')} className={row} aria-pressed={!filters.category}>
          <span className={cn('h-1.5 w-1.5 rounded-full transition', !filters.category ? 'bg-gold' : 'bg-transparent')} />
          <span className={cn(!filters.category && 'font-medium text-ink')}>All jewellery</span>
          <span className="ml-auto text-[12px] text-subtle tabular-nums">{products.length}</span>
        </button>
        {categories.map((c) => {
          const active = filters.category === c.slug
          return (
            <button key={c.slug} type="button" onClick={() => setCategory(c.slug)} className={row} aria-pressed={active}>
              <span className={cn('h-1.5 w-1.5 rounded-full transition', active ? 'bg-gold' : 'bg-transparent')} />
              <span className={cn(active && 'font-medium text-ink')}>{c.name}</span>
              <span className="ml-auto text-[12px] text-subtle tabular-nums">{count(c.slug)}</span>
            </button>
          )
        })}
      </Group>
      <Group title="Price">
        {PRICE_RANGES.map((r) => {
          const on = filters.prices.includes(r.value)
          return (
            <button key={r.value} type="button" role="checkbox" aria-checked={on} onClick={() => togglePrice(r.value)} className={row}>
              <Box checked={on} /> {r.label}
            </button>
          )
        })}
      </Group>
      <Group title="Availability & offers">
        <button type="button" role="checkbox" aria-checked={filters.inStock} onClick={() => setFlag('inStock', !filters.inStock)} className={row}>
          <Box checked={filters.inStock} /> In stock only
        </button>
        <button type="button" role="checkbox" aria-checked={filters.onSale} onClick={() => setFlag('onSale', !filters.onSale)} className={row}>
          <Box checked={filters.onSale} /> On offer
        </button>
      </Group>
      {activeCount > 0 && (
        <button type="button" onClick={clearAll} className="mt-6 text-[11.5px] uppercase tracking-[0.18em] text-gold-dark link-underline">
          Clear all filters
        </button>
      )}
    </div>
  )
}
