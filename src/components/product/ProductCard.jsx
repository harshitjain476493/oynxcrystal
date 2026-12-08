import { memo } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Heart, Plus } from 'lucide-react'
import ProductImage from './ProductImage'
import ProductBadges from './ProductBadges'
import Price from './Price'
import { getCategory } from '../../data/categories'
import { useUI } from '../../context/UIContext'
import { useAddToCart } from '../../hooks/useAddToCart'
import { useWishlistToggle } from '../../hooks/useWishlistToggle'
import { isAvailable } from './Availability'
import { cn } from '../../utils/cn'
import { asset } from '../../utils/asset'

function ProductCard({ product, eager = false, sizes = '(min-width:1024px) 25vw, 50vw' }) {
  const { openQuickView } = useUI()
  const addToCart = useAddToCart()
  const { onToggle, has } = useWishlistToggle()
  const saved = has(product.id)
  const available = isAvailable(product)
  const href = `/product/${product.slug}`

  return (
    <article className="group relative flex flex-col">
      <div className="relative">
        <Link to={href} aria-label={product.name} className="block">
          <ProductImage
            src={product.images[0]}
            alt={product.name}
            eager={eager}
            sizes={sizes}
            className="aspect-square"
            imgClassName="transition-transform duration-[1.2s] ease-(--ease-luxe) group-hover:scale-[1.04]"
          />
          {product.images[1] && (
            <img
              src={asset(product.images[1])}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 hidden h-full w-full object-cover opacity-0 transition-opacity duration-700 ease-(--ease-luxe) md:block md:group-hover:opacity-100"
            />
          )}
          {!available && <div className="absolute inset-0 bg-ivory/40" aria-hidden="true" />}
        </Link>

        <ProductBadges product={product} className="pointer-events-none absolute top-3 left-3" />

        <button
          type="button"
          onClick={() => onToggle(product)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-2 right-2 grid h-10 w-10 place-items-center rounded-full bg-ivory/80 text-ink backdrop-blur-sm transition hover:bg-ivory"
        >
          <Heart size={16} strokeWidth={1.5} className={cn('transition', saved && 'fill-rose stroke-rose')} />
        </button>

        {/* Desktop hover actions */}
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-2 gap-2 opacity-0 transition-all duration-500 ease-(--ease-luxe) group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 md:flex">
          <button
            type="button"
            onClick={() => addToCart(product)}
            disabled={!available}
            className="flex h-11 flex-1 items-center justify-center gap-2 bg-ink text-[10.5px] font-medium uppercase tracking-[0.18em] text-ivory transition hover:bg-gold-dark disabled:bg-ink/60"
          >
            {available ? 'Add to bag' : 'Sold out'}
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="grid h-11 w-11 place-items-center bg-ivory text-ink transition hover:bg-white"
          >
            <Eye size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <p className="mb-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-subtle">
          {getCategory(product.category)?.shortName}
        </p>
        <h3 className="font-serif text-[18px] leading-[1.2] text-ink sm:text-[20px]">
          <Link to={href} className="transition-colors hover:text-gold-dark">
            {product.name}
          </Link>
        </h3>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2.5">
          <Price price={product.price} originalPrice={product.originalPrice} />
          {/* Mobile quick add */}
          <button
            type="button"
            onClick={() => (product.variants?.length ? openQuickView(product) : addToCart(product))}
            disabled={!available}
            aria-label={`Add ${product.name} to bag`}
            className="-mr-1 -mb-1 grid h-10 w-10 shrink-0 place-items-center border border-line text-ink transition active:bg-ink active:text-ivory disabled:opacity-40 md:hidden"
          >
            <Plus size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </article>
  )
}

export default memo(ProductCard)
