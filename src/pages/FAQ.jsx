import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { AccordionItem } from '../components/ui/Accordion'
import { faqs } from '../data/faqs'
import { SITE } from '../config/site'
import { whatsappUrl } from '../utils/whatsapp'
import { WhatsAppIcon } from '../components/icons/BrandIcons'

export default function FAQ() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.flatMap((g) => g.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))),
  }
  return (
    <>
      <Seo title="FAQ" description="How ordering on WhatsApp works, payment, shipping, gifting and jewellery care at ONYX CRYSTALS." path="/faq" />
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <PageHeader eyebrow="Help" title="Frequently asked questions" crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />
      <div className="container-luxe py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <nav aria-label="FAQ topics" className="hidden lg:col-span-3 lg:block">
            <ul className="sticky top-28 space-y-3 text-[13px] uppercase tracking-[0.16em]">
              {faqs.map((g) => (
                <li key={g.group}>
                  <a href={`#faq-${g.group.toLowerCase().replace(/\W+/g, '-')}`} className="text-charcoal link-underline">{g.group}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-14 lg:col-span-8 lg:col-start-5">
            {faqs.map((g) => (
              <section key={g.group} id={`faq-${g.group.toLowerCase().replace(/\W+/g, '-')}`} className="scroll-mt-28">
                <h2 className="mb-2 text-[30px]">{g.group}</h2>
                <div className="border-t border-line">
                  {g.items.map((f) => (
                    <AccordionItem key={f.q} title={f.q} titleClass="font-serif text-[20px] text-ink normal-case">
                      <p>{f.a}</p>
                    </AccordionItem>
                  ))}
                </div>
              </section>
            ))}
            <div className="border border-line bg-porcelain p-8 text-center">
              <h2 className="text-[28px]">Still have a question?</h2>
              <p className="mt-2 text-[14.5px] text-muted">We’re happy to help on WhatsApp, or read our <Link to="/shipping-returns" className="text-gold-dark underline underline-offset-4">shipping & returns</Link> page.</p>
              <a href={whatsappUrl(`Hello ${SITE.name}! I have a question.`)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-6">
                <WhatsAppIcon size={17} /> Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
