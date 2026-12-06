import { testimonials } from '../../data/testimonials'
import Reveal from '../ui/Reveal'

/** Renders only when genuine testimonials are added in src/data/testimonials.js */
export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="bg-porcelain py-20 lg:py-28">
      <div className="container-luxe">
        <Reveal className="mb-12 text-center">
          <p className="eyebrow">Kind words</p>
          <h2 className="display mt-4 text-[38px] sm:text-[48px]">From our customers</h2>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.08} as="figure" className="border border-line bg-ivory p-8">
              <blockquote className="font-serif text-[21px] leading-snug text-ink">“{t.quote}”</blockquote>
              <figcaption className="mt-6 text-[12px] uppercase tracking-[0.18em] text-muted">
                {t.name}
                {t.city && <span className="text-subtle"> · {t.city}</span>}
                {t.product && <span className="mt-1 block normal-case tracking-normal text-subtle">{t.product}</span>}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
