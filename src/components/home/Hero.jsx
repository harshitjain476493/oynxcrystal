import { asset } from '../../utils/asset'
import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SITE } from '../../config/site'
import { PRICE_BOUNDS } from '../../data/products'
import { formatPrice } from '../../utils/currency'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ivory">
      <div className="container-luxe grid items-center gap-10 pt-4 pb-16 lg:min-h-[calc(100vh-120px)] lg:grid-cols-12 lg:gap-6 lg:pt-6 lg:pb-20">
        {/* Visual */}
        <m.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease }}
          className="relative lg:order-2 lg:col-span-7 lg:col-start-6"
        >
          <div className="relative ml-auto aspect-[4/5] w-full overflow-hidden bg-cream sm:aspect-[5/4] lg:aspect-[4/5] lg:w-[88%]">
            {/* Hero photo: swap for a lifestyle/model shot when available */}
            <img src={asset("/images/products/pink-flower-pendant-necklace-1.webp")} alt="Pink blossom pendant necklace from ONYX CRYSTALS on a marble stand" fetchPriority="high" className="h-full w-full object-cover" width="918" height="1084" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/15 via-transparent to-transparent" />
          </div>
          {/* Floating detail card */}
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease }}
            className="absolute -bottom-8 left-0 hidden w-[36%] border-[10px] border-ivory bg-ivory shadow-soft sm:block lg:-left-10 lg:bottom-12 lg:w-[34%]"
          >
            <img src={asset("/images/products/tulip-pendant-necklace-1.webp")} alt="" aria-hidden="true" className="aspect-[9/11] w-full object-cover" loading="lazy" />
          </m.div>
          <m.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute top-6 right-5 hidden origin-top-right rotate-90 translate-x-full text-[10px] uppercase tracking-[0.4em] text-subtle lg:block"
          >
            {SITE.handle}
          </m.p>
        </m.div>

        {/* Copy */}
        <div className="relative z-10 lg:order-1 lg:col-span-5 lg:col-start-1 lg:row-start-1">
          <m.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="eyebrow">
            Onyxcrystals.co · Crystal jewellery
          </m.p>
          <m.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease }}
            className="display mt-6 text-[52px] sm:text-[72px] lg:text-[88px] xl:text-[100px]"
          >
            Made for <em className="font-normal text-gold-dark">timeless</em> beauty.
          </m.h1>
          <m.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease }}
            className="mt-7 max-w-md text-[16px] leading-relaxed text-muted"
          >
            Delicate crystal jewellery, minimal designs and elegant pieces for daily wear, gifting and the moments that matter.
          </m.p>
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Link to="/shop" className="btn-primary group">
              Shop the collection
              <ArrowRight size={15} strokeWidth={1.4} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/collections/gift-hampers" className="btn-outline">
              Explore gifting
            </Link>
          </m.div>
          <m.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-12 grid max-w-md grid-cols-3 border-t border-line pt-6 text-left"
          >
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-subtle">From</dt>
              <dd className="mt-1 font-serif text-[19px] sm:text-[24px]">{formatPrice(PRICE_BOUNDS.min)}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-subtle">Ordering</dt>
              <dd className="mt-1 font-serif text-[19px] sm:text-[24px]">WhatsApp</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.2em] text-subtle">For</dt>
              <dd className="mt-1 font-serif text-[19px] sm:text-[24px]">Every day</dd>
            </div>
          </m.dl>
        </div>
      </div>
    </section>
  )
}
