import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ProductCard from '../product/ProductCard'

export default function ProductCarousel({ products, label }) {
  const ref = useRef(null)
  const scroll = (dir) => {
    const el = ref.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }
  return (
    <div className="relative">
      <div
        ref={ref}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-smooth px-5 sm:-mx-8 sm:gap-6 sm:px-8 lg:mx-0 lg:px-0"
        role="region"
        aria-label={label}
        tabIndex={0}
      >
        {products.map((p) => (
          <div key={p.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[calc(25%-18px)]">
            <ProductCard product={p} sizes="(min-width:1024px) 25vw, 46vw" />
          </div>
        ))}
      </div>
      <div className="mt-8 hidden justify-end gap-2 lg:flex">
        <button type="button" onClick={() => scroll(-1)} aria-label="Scroll left" className="grid h-12 w-12 place-items-center border border-line transition hover:border-ink">
          <ChevronLeft size={18} strokeWidth={1.3} />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label="Scroll right" className="grid h-12 w-12 place-items-center border border-line transition hover:border-ink">
          <ChevronRight size={18} strokeWidth={1.3} />
        </button>
      </div>
    </div>
  )
}
