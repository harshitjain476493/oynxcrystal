import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Heart, Share2 } from 'lucide-react'
import Seo from '../components/Seo'
import Breadcrumbs from '../components/Breadcrumbs'
import ProductGallery from '../components/product/ProductGallery'
import Price from '../components/product/Price'
import Availability, { isAvailable } from '../components/product/Availability'
import VariantSelector from '../components/product/VariantSelector'
import ProductBadges from '../components/product/ProductBadges'
import QuantitySelector from '../components/ui/QuantitySelector'
import PincodeChecker from '../components/cart/PincodeChecker'
import { AccordionItem } from '../components/ui/Accordion'
import SectionHeading from '../components/ui/SectionHeading'
import ProductGrid from '../components/product/ProductGrid'
import ProductCarousel from '../components/home/ProductCarousel'
import { WhatsAppIcon } from '../components/icons/BrandIcons'
import { getProductBySlug, getRelatedProducts } from '../data/products'
import { getCategory } from '../data/categories'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useWishlistToggle } from '../hooks/useWishlistToggle'
import { useRecentlyViewed } from '../hooks/useRecentlyViewed'
import { defaultSelection, priceFor } from '../utils/variants'
import { buildProductEnquiry, whatsappUrl } from '../utils/whatsapp'
import { shareProduct } from '../utils/share'
import { formatPrice } from '../utils/currency'
import { MAX_QTY_PER_ITEM, SITE } from '../config/site'
import { cn } from '../utils/cn'
import NotFound from './NotFound'

export default function ProductDetails() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  if (!product) return <NotFound />
  return <ProductView key={product.id} product={product} />
}

function ProductView({ product }) {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { toast } = useToast()
  const { onToggle, has } = useWishlistToggle()
  const { products: recent } = useRecentlyViewed(product.id)
  const [qty, setQty] = useState(1)
  const [selection, setSelection] = useState(() => defaultSelection(product))
  const category = getCategory(product.category)
  const related = useMemo(() => getRelatedProducts(product, 4), [product])
  const available = isAvailable(product)
  const unitPrice = priceFor(product, selection)
  const saved = has(product.id)

  useEffect(() => window.scrollTo(0, 0), [product.id])

  const add = () => {
    if (!available) return
    addItem(product, qty, selection)
    toast(`Added to your bag: ${product.name}${qty > 1 ? ` × ${qty}` : ''}`, { action: { to: '/cart', label: 'View bag' } })
  }
  const buyNow = () => {
    if (!available) return
    addItem(product, qty, selection)
    navigate('/checkout')
  }
  const share = async () => {
    const r = await shareProduct(product)
    if (r === 'copied') toast('Link copied to clipboard')
    if (r === 'failed') toast('Could not share this page', { type: 'info' })
  }

  const pageUrl = `${SITE.url}/product/${product.slug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images.map((i) => `${SITE.url}${i}`),
    sku: product.id,
    category: category?.name,
    brand: { '@type': 'Brand', name: SITE.name },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.price,
      availability: available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: pageUrl,
    },
  }

  return (
    <>
      <Seo title={product.name} description={product.description.slice(0, 155)} path={`/product/${product.slug}`} type="product" />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>

      <div className="container-luxe pt-6 pb-16 lg:pt-10 lg:pb-24">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: category?.name || 'Shop', to: category ? `/collections/${category.slug}` : '/shop' }, { label: product.name }]} />

        <div className="mt-6 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ProductGallery images={product.images} name={product.name} />
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow">{category?.name}</p>
                <ProductBadges product={product} className="!flex-row" />
              </div>
              <h1 className="display mt-4 text-[36px] sm:text-[46px]">{product.name}</h1>
              <Price price={unitPrice} originalPrice={product.originalPrice} size="lg" showSaving className="mt-5" />
              <p className="mt-1.5 text-[12.5px] text-subtle">Shipping and payment details are confirmed on WhatsApp.</p>

              <div className="hairline my-7" />

              <p className="text-[15.5px] leading-[1.8] text-charcoal">{product.description}</p>

              <div className="mt-7 space-y-6">
                <VariantSelector variants={product.variants} selection={selection} onChange={setSelection} />
                <div className="flex items-center justify-between">
                  <span className="field-label !mb-0">Quantity</span>
                  <Availability value={product.availability} />
                </div>
                <div className="flex gap-3">
                  <QuantitySelector value={qty} onChange={setQty} max={MAX_QTY_PER_ITEM} />
                  <button type="button" onClick={add} disabled={!available} className="btn-primary flex-1 px-4">
                    {available ? `Add to bag · ${formatPrice(unitPrice * qty)}` : 'Sold out'}
                  </button>
                </div>
                <button type="button" onClick={buyNow} disabled={!available} className="btn-outline w-full">
                  Buy now
                </button>
                <PincodeChecker items={[{ price: unitPrice, quantity: qty, shippingWeightKg: product.shippingWeightKg }]} className="border border-line bg-porcelain p-4" />
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onToggle(product)}
                    aria-pressed={saved}
                    className="inline-flex min-h-11 items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-charcoal transition hover:text-ink"
                  >
                    <Heart size={16} strokeWidth={1.5} className={cn(saved && 'fill-rose stroke-rose')} />
                    {saved ? 'Saved' : 'Save to wishlist'}
                  </button>
                  <button type="button" onClick={share} className="inline-flex min-h-11 items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-charcoal transition hover:text-ink">
                    <Share2 size={16} strokeWidth={1.5} /> Share
                  </button>
                  <a
                    href={whatsappUrl(buildProductEnquiry(product, pageUrl))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-[#1f5f46] transition hover:text-ink"
                  >
                    <WhatsAppIcon size={16} /> Ask a question
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-line">
                <AccordionItem title="Product information" defaultOpen>
                  <dl className="divide-y divide-line/70">
                    <div className="flex justify-between gap-6 py-2.5">
                      <dt className="text-subtle">Category</dt>
                      <dd className="text-right text-charcoal">{category?.name}</dd>
                    </div>
                    {(product.specifications || []).map((s) => (
                      <div key={s.label} className="flex justify-between gap-6 py-2.5">
                        <dt className="text-subtle">{s.label}</dt>
                        <dd className="text-right text-charcoal">{s.value}</dd>
                      </div>
                    ))}
                    <div className="flex justify-between gap-6 py-2.5">
                      <dt className="text-subtle">Product code</dt>
                      <dd className="text-right text-charcoal uppercase">{product.id}</dd>
                    </div>
                  </dl>
                </AccordionItem>
                <AccordionItem title="Ordering, shipping & payment">
                  <p>
                    Add this piece to your bag and place your order through WhatsApp at checkout. We will confirm availability,
                    shipping charges, delivery time and payment details with you in the chat. No payment is taken on this website.
                  </p>
                </AccordionItem>
                <AccordionItem title="Jewellery care">
                  <p>
                    Keep away from perfume, water and lotions. Wipe gently with a soft dry cloth after wearing and store separately
                    in a pouch or box to protect the finish.
                  </p>
                </AccordionItem>
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-line bg-porcelain py-16 lg:py-24">
          <div className="container-luxe">
            <SectionHeading eyebrow="You may also like" title="Pairs beautifully with" link={{ to: category ? `/collections/${category.slug}` : '/shop', label: 'View collection' }} />
            <ProductGrid products={related} animate={false} />
          </div>
        </section>
      )}

      {recent.length > 0 && (
        <section className="py-16 lg:py-24">
          <div className="container-luxe">
            <SectionHeading eyebrow="Your history" title="Recently viewed" />
            <ProductCarousel products={recent} label="Recently viewed products" />
          </div>
        </section>
      )}

      {/* Mobile sticky purchase bar */}
      <div className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory/95 px-4 pt-3 backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-serif text-[16px] leading-tight">{product.name}</p>
            <p className="text-[13px] tabular-nums text-muted">{formatPrice(unitPrice)}</p>
          </div>
          <button type="button" onClick={add} disabled={!available} className="btn-primary min-h-12 shrink-0 px-5">
            {available ? 'Add to bag' : 'Sold out'}
          </button>
        </div>
      </div>
      <div className="h-20 lg:hidden" aria-hidden="true" />
    </>
  )
}
