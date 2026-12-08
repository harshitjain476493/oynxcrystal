import { asset } from '../../utils/asset'
import { Link } from 'react-router-dom'
import { newArrivalProducts } from '../../data/products'
import SectionHeading from '../ui/SectionHeading'
import ProductCard from '../product/ProductCard'
import Reveal from '../ui/Reveal'

export default function NewArrivals() {
  const items = newArrivalProducts().slice(0, 4)
  if (!items.length) return null
  return (
    <section className="bg-porcelain py-20 lg:py-28">
      <div className="container-luxe">
        <SectionHeading eyebrow="Just in" title="New arrivals" intro="The latest pieces from our catalogue, from Korean pearl combos to floral charm bracelets." link={{ to: '/shop?sort=newest', label: 'Shop new in' }} />
        <div className="grid gap-x-3.5 gap-y-10 sm:gap-x-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Link to="/shop?sort=newest" className="group relative block h-full overflow-hidden bg-cream">
              <img src={asset("/images/products/tulip-chain-bracelet-1.webp")} alt="New arrival: tulip chain bracelet on a pink velvet box" loading="lazy" className="aspect-[4/5] h-full w-full object-cover transition-transform duration-[1.4s] ease-(--ease-luxe) group-hover:scale-[1.04] lg:aspect-auto" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/50 to-transparent p-7 text-ivory">
                <p className="text-[10px] uppercase tracking-[0.24em] text-ivory/80">New season</p>
                <p className="mt-2 font-serif text-[34px] leading-none text-ivory">Little everyday luxuries</p>
              </div>
            </Link>
          </Reveal>
          <div className="grid grid-cols-2 gap-x-3.5 gap-y-10 sm:gap-x-6 lg:col-span-7">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} sizes="(min-width:1024px) 28vw, 50vw" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
