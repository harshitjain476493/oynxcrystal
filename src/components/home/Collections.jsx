import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { categories } from '../../data/categories'
import { products } from '../../data/products'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { cn } from '../../utils/cn'
import { asset } from '../../utils/asset'

const countFor = (slug) => products.filter((p) => p.category === slug).length

function Tile({ c, className = '', tall = false, index }) {
  return (
    <Reveal delay={index * 0.06} className={className}>
      <Link to={`/collections/${c.slug}`} className="group relative block h-full overflow-hidden bg-cream">
        <img
          src={asset(c.image)}
          alt={`${c.name} collection`}
          loading="lazy"
          className={cn(
            'h-full w-full object-cover transition-transform duration-[1.4s] ease-(--ease-luxe) group-hover:scale-[1.05]',
            tall ? 'aspect-[4/5] lg:aspect-auto' : 'aspect-[4/5]',
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-ivory sm:p-7">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-ivory/75">{countFor(c.slug)} {countFor(c.slug) === 1 ? 'piece' : 'pieces'}</p>
            <h3 className={cn('mt-2 font-serif leading-none text-ivory', tall ? 'text-[34px] sm:text-[44px]' : 'text-[26px] sm:text-[30px]')}>
              {c.name}
            </h3>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ivory/50 transition duration-500 group-hover:bg-ivory group-hover:text-ink">
            <ArrowUpRight size={16} strokeWidth={1.4} />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}

export default function Collections() {
  const [first, ...rest] = categories
  return (
    <section className="py-20 lg:py-28">
      <div className="container-luxe">
        <SectionHeading eyebrow="Shop by collection" title="Find your piece" link={{ to: '/shop', label: 'View all' }} />
        {/* Mobile: horizontal scroll */}
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:hidden">
          {categories.map((c, i) => (
            <div key={c.slug} className="w-[72%] shrink-0 snap-start">
              <Tile c={c} index={i} />
            </div>
          ))}
        </div>
        {/* Tablet / desktop: editorial grid */}
        <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 lg:gap-5">
          <Tile c={first} tall index={0} className="sm:col-span-2 lg:col-span-2 lg:row-span-2" />
          {rest.map((c, i) => (
            <Tile key={c.slug} c={c} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
