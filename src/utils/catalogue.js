import { searchProducts } from './search'

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'popular', label: 'Most popular' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

export const PRICE_RANGES = [
  { value: 'under-150', label: 'Under ₹150', min: 0, max: 149 },
  { value: '150-250', label: '₹150 – ₹250', min: 150, max: 250 },
  { value: '251-500', label: '₹251 – ₹500', min: 251, max: 500 },
  { value: 'over-500', label: 'Above ₹500', min: 501, max: Infinity },
]

const score = (p) => (p.featured ? 2 : 0) + (p.bestseller ? 1 : 0)

/** Applies search, filters and sort. Pure function, easy to test. */
export function filterProducts(list, { q = '', category = '', prices = [], inStock = false, onSale = false, sort = 'featured' }) {
  let out = q.trim() ? searchProducts(q, list) : [...list]
  if (category) out = out.filter((p) => p.category === category)
  if (prices.length) {
    const ranges = PRICE_RANGES.filter((r) => prices.includes(r.value))
    out = out.filter((p) => ranges.some((r) => p.price >= r.min && p.price <= r.max))
  }
  if (inStock) out = out.filter((p) => p.availability !== 'out_of_stock')
  if (onSale) out = out.filter((p) => p.originalPrice && p.originalPrice > p.price)

  const stable = (fn) => out.map((p, i) => [p, i]).sort((a, b) => fn(a[0], b[0]) || a[1] - b[1]).map(([p]) => p)
  switch (sort) {
    case 'price-asc':
      return stable((a, b) => a.price - b.price)
    case 'price-desc':
      return stable((a, b) => b.price - a.price)
    case 'newest':
      return stable((a, b) => (b.newArrival - a.newArrival) || b.addedOrder - a.addedOrder)
    case 'popular':
      return stable((a, b) => (b.bestseller - a.bestseller) || (b.featured - a.featured))
    case 'featured':
    default:
      // When searching, keep relevance order unless the user picks another sort.
      return q.trim() ? out : stable((a, b) => score(b) - score(a))
  }
}
