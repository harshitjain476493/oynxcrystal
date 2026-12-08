import { asset } from '../utils/asset'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/ui/Reveal'
import { categories } from '../data/categories'
import { SITE } from '../config/site'
import { InstagramIcon, WhatsAppIcon } from '../components/icons/BrandIcons'
import { whatsappUrl } from '../utils/whatsapp'

export default function About() {
  return (
    <>
      <Seo title="Our Story" description="ONYX CRYSTALS is a jewellery brand crafted for women who love timeless beauty: delicate crystal jewellery, minimal designs and elegant gifting." path="/about" />
      <PageHeader eyebrow="About us" title="Our story" crumbs={[{ label: 'Home', to: '/' }, { label: 'Our Story' }]} />

      <section className="py-16 lg:py-28">
        <div className="container-luxe grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <img src={asset("/images/products/oxidised-silver-jhumka-earrings-combo-set-of-3-1.webp")} alt="Three pairs of oxidised jhumka earrings in an ONYX CRYSTALS gift box" className="aspect-[4/5] w-full object-cover" />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <h2 className="display text-[38px] sm:text-[52px]">
              Crafted for women who love <em className="font-normal text-gold-dark">timeless</em> beauty.
            </h2>
            <div className="mt-8 space-y-5 text-[16px] leading-[1.85] text-muted">
              <p>
                {SITE.name} is a jewellery brand built around a simple feeling: the joy of wearing something beautiful every day.
                Our collection features delicate crystal jewellery, minimal designs and elegant pieces, perfect for daily wear,
                gifting and special moments.
              </p>
              <p>
                You’ll find dainty gold-tone pendants shaped like moons, hearts, bows and tulips; Korean-style pearl earring combos;
                floral and clover bracelets; traditional oxidised jhumkas and kundan-style jhoomars; and curated gift hampers for
                birthdays and Raksha Bandhan.
              </p>
              <p>
                We started sharing our pieces on Instagram as <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-gold-dark underline underline-offset-4">@{SITE.handle}</a>, and we still
                take every order personally on WhatsApp, so you always talk to a real person who can help you choose.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-porcelain py-16 lg:py-24">
        <div className="container-luxe">
          <div className="grid gap-px bg-line md:grid-cols-3">
            {[
              { n: '01', t: 'Thoughtfully chosen', d: 'Every piece in our catalogue is picked for how it looks and feels when you wear it, every day.' },
              { n: '02', t: 'Made to be given', d: 'Many of our pieces come ready for gifting, from curated hampers to surprise mystery boxes.' },
              { n: '03', t: 'Personal service', d: 'No bots and no checkout forms to wrestle with. Just a WhatsApp conversation with us.' },
            ].map((v, i) => (
              <Reveal key={v.n} delay={i * 0.08} className="bg-porcelain p-8 lg:p-10">
                <span className="font-serif text-[40px] text-gold">{v.n}</span>
                <h3 className="mt-3 text-[26px]">{v.t}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-luxe">
          <h2 className="display text-center text-[38px] sm:text-[48px]">Explore the collection</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {categories.map((c) => (
              <Link key={c.slug} to={`/collections/${c.slug}`} className="btn-outline">{c.name}</Link>
            ))}
          </div>
          <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={whatsappUrl(`Hello ${SITE.name}!`)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon size={17} /> Say hello on WhatsApp
            </a>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              <InstagramIcon size={16} /> Follow on Instagram
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
