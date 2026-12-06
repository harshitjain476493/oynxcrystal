import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowRight, X } from 'lucide-react'
import { useUI } from '../../context/UIContext'
import { useLockBody, useEscape } from '../../hooks/useLockBody'
import { useAddToCart } from '../../hooks/useAddToCart'
import ProductImage from './ProductImage'
import Price from './Price'
import Availability, { isAvailable } from './Availability'
import VariantSelector from './VariantSelector'
import QuantitySelector from '../ui/QuantitySelector'
import { defaultSelection, priceFor } from '../../utils/variants'
import { getCategory } from '../../data/categories'
import { MAX_QTY_PER_ITEM } from '../../config/site'
import { cn } from '../../utils/cn'

export default function QuickView() {
  const { quickView: product, closeQuickView } = useUI()
  const addToCart = useAddToCart()
  const [qty, setQty] = useState(1)
  const [selection, setSelection] = useState({})
  const [img, setImg] = useState(0)

  useEffect(() => {
    if (product) {
      setQty(1)
      setImg(0)
      setSelection(defaultSelection(product))
    }
  }, [product])

  useLockBody(!!product)
  useEscape(!!product, closeQuickView)

  return (
    <AnimatePresence>
      {product && (
        <m.div className="fixed inset-0 z-[75] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]" onClick={closeQuickView} />
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view: ${product.name}`}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-ivory sm:grid-cols-2"
          >
            <button type="button" onClick={closeQuickView} aria-label="Close quick view" className="absolute top-2 right-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-ivory/80 text-ink">
              <X size={20} strokeWidth={1.4} />
            </button>
            <div className="relative">
              <ProductImage src={product.images[img]} alt={product.name} className="aspect-square sm:aspect-auto sm:h-full sm:min-h-[460px]" eager />
              {product.images.length > 1 && (
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                  {product.images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setImg(i)}
                      aria-label={`Show image ${i + 1}`}
                      className="grid h-6 w-6 place-items-center"
                    >
                      <span className={cn('h-1.5 rounded-full transition-all', i === img ? 'w-5 bg-ink' : 'w-1.5 bg-ink/30')} />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-col p-6 sm:p-9">
              <p className="eyebrow">{getCategory(product.category)?.name}</p>
              <h2 className="mt-3 text-[30px] leading-[1.1]">{product.name}</h2>
              <Price price={priceFor(product, selection)} originalPrice={product.originalPrice} size="lg" showSaving className="mt-4" />
              <Availability value={product.availability} className="mt-3" />
              <p className="mt-5 line-clamp-4 text-[14.5px] leading-relaxed text-muted">{product.description}</p>
              <div className="mt-6 space-y-5">
                <VariantSelector variants={product.variants} selection={selection} onChange={setSelection} />
                <div className="flex gap-3">
                  <QuantitySelector value={qty} onChange={setQty} max={MAX_QTY_PER_ITEM} />
                  <button
                    type="button"
                    disabled={!isAvailable(product)}
                    onClick={() => {
                      if (addToCart(product, qty, selection)) closeQuickView()
                    }}
                    className="btn-primary flex-1 px-4"
                  >
                    {isAvailable(product) ? 'Add to bag' : 'Sold out'}
                  </button>
                </div>
              </div>
              <Link
                to={`/product/${product.slug}`}
                onClick={closeQuickView}
                className="group mt-6 inline-flex items-center gap-2 self-start text-[11.5px] font-medium uppercase tracking-[0.2em] text-ink"
              >
                <span className="link-underline">View full details</span>
                <ArrowRight size={14} strokeWidth={1.4} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
