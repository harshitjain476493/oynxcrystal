import { asset } from '../../utils/asset'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../ui/Reveal'

export default function Editorial() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-luxe space-y-5 lg:space-y-6">
        {/* Gifting banner */}
        <Reveal>
          <Link to="/collections/gift-hampers" className="group grid overflow-hidden bg-ink sm:grid-cols-2 lg:grid-cols-[1fr_1.15fr]">
            <div className="relative overflow-hidden sm:order-2">
              <img
                src={asset("/images/products/premium-birthday-gift-hamper-for-her-1.webp")}
                alt="ONYX CRYSTALS birthday gift hamper with jewellery, chocolates, a scrunchie and a birthday card"
                loading="lazy"
                className="aspect-square h-full w-full object-cover transition-transform duration-[1.6s] ease-(--ease-luxe) group-hover:scale-[1.03] lg:aspect-[5/4]"
              />
            </div>
            <div className="flex items-center p-8 sm:order-1 sm:p-12 lg:p-20">
              <div className="max-w-md text-ivory">
                <p className="text-[10.5px] uppercase tracking-[0.28em] text-gold-light">The gifting edit</p>
                <h2 className="display mt-4 text-[40px] text-ivory sm:text-[48px] lg:text-[58px]">Wrapped with love, ready to surprise.</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-ivory/75">
                  Birthday and Raksha Bandhan hampers, and Dairy Milk blind bags with hidden jewellery surprises, for the people who matter.
                </p>
                <span className="btn-ghost-light mt-8">
                  Shop gifts <ArrowRight size={15} strokeWidth={1.4} />
                </span>
              </div>
            </div>
          </Link>
        </Reveal>

        {/* Two-up */}
        <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {[
            { to: '/collections/earrings', img: '/images/products/oxidised-elephant-motif-jhumka-earrings-1.webp', eyebrow: 'Heritage', title: 'Jhumkas & jhoomars', alt: 'Oxidised elephant motif jhumka earrings with pearl drops' },
            { to: '/collections/necklaces', img: '/images/products/crescent-moon-pendant-necklace-1.webp', eyebrow: 'Everyday gold', title: 'Dainty pendants', alt: 'Gold crescent moon pendant necklace' },
          ].map((b, i) => (
            <Reveal key={b.to} delay={i * 0.1}>
              <Link to={b.to} className="group relative block overflow-hidden bg-cream">
                <img src={asset(b.img)} alt={b.alt} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1.4s] ease-(--ease-luxe) group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7 text-ivory sm:p-9">
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.28em] text-gold-light">{b.eyebrow}</p>
                    <h3 className="mt-3 font-serif text-[32px] leading-none text-ivory sm:text-[40px]">{b.title}</h3>
                  </div>
                  <ArrowRight size={20} strokeWidth={1.3} className="transition-transform duration-500 group-hover:translate-x-1.5" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
