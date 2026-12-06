/**
 * ONYX CRYSTALS — product catalogue.
 *
 * Each product is one JSON file in src/content/products/ (the file name is the
 * product's URL, e.g. bow-necklace-anti-tarnish-gold.json -> /product/bow-necklace-anti-tarnish-gold).
 *
 * The easiest way to add, edit, hide or delete products is the admin panel at /admin
 * (see ADMIN-GUIDE.md). You can also edit the JSON files by hand.
 *
 * Fields
 * - name, description, price (rupees), originalPrice (optional, shown crossed out)
 * - category: necklaces | earrings | bracelets | sets | gift-hampers
 * - images: list of paths; first is the main photo
 * - availability: in_stock | low_stock | out_of_stock
 * - featured / bestseller / newArrival: homepage sections and badges
 * - addedOrder: higher = newer (used by "Newest" sort)
 * - hidden: true keeps the product off the website without deleting it
 * - variants (optional): [{ name: 'Colour', options: ['Gold', 'Silver'] }]
 */

const files = import.meta.glob('../content/products/*.json', { eager: true, import: 'default' })

const num = (v) => (v === '' || v == null || Number.isNaN(Number(v)) ? null : Number(v))
const list = (v) => (Array.isArray(v) ? v.filter((x) => x !== '' && x != null) : [])

function normalise(raw, slug) {
  const price = num(raw.price) ?? 0
  const original = num(raw.originalPrice)
  return {
    id: raw.id || slug,
    slug,
    name: raw.name || slug,
    catalogueTitle: raw.catalogueTitle || '',
    description: raw.description || '',
    price,
    originalPrice: original && original > price ? original : null,
    category: raw.category || 'necklaces',
    images: list(raw.images).length ? list(raw.images) : ['/og-image.jpg'],
    availability: raw.availability || 'in_stock',
    featured: !!raw.featured,
    bestseller: !!raw.bestseller,
    newArrival: !!raw.newArrival,
    addedOrder: num(raw.addedOrder) ?? 0,
    tags: list(raw.tags).map(String),
    specifications: list(raw.specifications).filter((s) => s && s.label && s.value),
    variants: list(raw.variants)
      .filter((v) => v && v.name && list(v.options).length)
      .map((v) => ({ name: v.name, options: list(v.options) })),
    shippingWeightKg: num(raw.shippingWeightKg),
    hidden: !!raw.hidden,
  }
}

export const products = Object.entries(files)
  .map(([path, raw]) => normalise(raw, path.split('/').pop().replace(/\.json$/, '')))
  .filter((p) => !p.hidden)
  .sort((a, b) => b.addedOrder - a.addedOrder || a.name.localeCompare(b.name))

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug)
export const getProductById = (id) => products.find((p) => p.id === id)

export const featuredProducts = () => products.filter((p) => p.featured)
export const bestsellerProducts = () => products.filter((p) => p.bestseller)
export const newArrivalProducts = () =>
  products.filter((p) => p.newArrival).sort((a, b) => b.addedOrder - a.addedOrder)

export const getRelatedProducts = (product, limit = 4) => {
  const same = products.filter((p) => p.id !== product.id && p.category === product.category)
  const others = products.filter((p) => p.id !== product.id && p.category !== product.category)
  return [...same, ...others].slice(0, limit)
}

const prices = products.map((p) => p.price)
export const PRICE_BOUNDS = {
  min: prices.length ? Math.min(...prices) : 0,
  max: prices.length ? Math.max(...prices) : 0,
}
