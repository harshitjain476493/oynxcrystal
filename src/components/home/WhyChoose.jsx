import { Gem, Gift, MessageCircle, Sparkles } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { PRICE_BOUNDS } from '../../data/products'
import { formatPrice } from '../../utils/currency'

// Every point here is based on the current catalogue — update if the range changes.
const points = [
  {
    icon: Sparkles,
    title: 'Designed for every day',
    text: 'Minimal pendants and bracelets, with anti-tarnish and stainless steel pieces made to keep up with daily wear.',
  },
  {
    icon: Gem,
    title: 'Fine-looking, fairly priced',
    text: `Crystal, cubic zirconia and pearl-look pieces starting from ${formatPrice(PRICE_BOUNDS.min)}.`,
  },
  {
    icon: Gift,
    title: 'Made for gifting',
    text: 'Curated birthday and Raksha Bandhan hampers, plus mystery chocolate-and-jewellery surprises.',
  },
  {
    icon: MessageCircle,
    title: 'Personal ordering',
    text: 'Every order is confirmed by a real person on WhatsApp, so you can ask anything before you pay.',
  },
]

export default function WhyChoose() {
  return (
    <section className="border-y border-line bg-ivory py-20 lg:py-24">
      <div className="container-luxe">
        <Reveal className="mx-auto mb-14 max-w-xl text-center">
          <p className="eyebrow">Why ONYX CRYSTALS</p>
          <h2 className="display mt-4 text-[38px] sm:text-[48px]">Small details, thoughtfully done</h2>
        </Reveal>
        <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="bg-ivory px-6 py-10 text-center sm:px-8">
              <p.icon size={26} strokeWidth={1.1} className="mx-auto text-gold" />
              <h3 className="mt-6 text-[23px]">{p.title}</h3>
              <p className="mx-auto mt-3 max-w-[260px] text-[14px] leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
