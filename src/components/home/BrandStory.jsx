import { asset } from '../../utils/asset'
import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal'
import { GemMark } from '../icons/BrandIcons'

export default function BrandStory() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container-luxe grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="relative lg:col-span-5">
          <img src={asset("/images/products/bow-necklace-anti-tarnish-gold-1.webp")} alt="Gold bow pendant necklace in an ivory gift box" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          <div className="absolute -right-3 -bottom-6 hidden h-40 w-40 place-items-center border border-gold/40 bg-ivory sm:grid lg:-right-12">
            <div className="text-center">
              <GemMark size={30} className="mx-auto text-gold" />
              <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-charcoal">Thoughtfully<br />designed</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow">Our story</p>
          <h2 className="display mt-5 text-[40px] sm:text-[54px] lg:text-[64px]">
            Jewellery for women who love <em className="font-normal text-gold-dark">timeless</em> beauty.
          </h2>
          <div className="mt-8 space-y-5 text-[16px] leading-[1.85] text-muted">
            <p>
              ONYX CRYSTALS is a jewellery brand crafted for women who love timeless beauty. Our collection brings together
              delicate crystal jewellery, minimal designs and elegant pieces, perfect for daily wear, gifting and special moments.
            </p>
            <p>
              From dainty gold-tone pendants to Korean pearl earrings and traditional oxidised jhumkas, each piece is chosen to feel
              personal, and every order is confirmed one-to-one with us on WhatsApp.
            </p>
          </div>
          <Link to="/about" className="btn-outline mt-10">Read our story</Link>
        </Reveal>
      </div>
    </section>
  )
}
