import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, MessageCircle } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import { InstagramIcon, WhatsAppIcon } from '../components/icons/BrandIcons'
import { SITE } from '../config/site'
import { openWhatsApp, whatsappUrl } from '../utils/whatsapp'
import { useToast } from '../context/ToastContext'
import { cn } from '../utils/cn'

const TOPICS = ['Product question', 'Help with an order', 'Gifting & hampers', 'Bulk or custom order', 'Something else']

export default function Contact() {
  const [form, setForm] = useState({ name: '', topic: TOPICS[0], message: '' })
  const [errors, setErrors] = useState({})
  const { toast } = useToast()

  const submit = (e) => {
    e.preventDefault()
    const errs = {}
    if (form.name.trim().length < 2) errs.name = 'Please enter your name.'
    if (form.message.trim().length < 5) errs.message = 'Please write a short message.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    const text = `Hello ${SITE.name}!\nName: ${form.name.trim()}\nTopic: ${form.topic}\n\n${form.message.trim()}`
    openWhatsApp(whatsappUrl(text))
    toast('WhatsApp opened. Send the message and we’ll reply there.', { type: 'info' })
  }

  return (
    <>
      <Seo title="Contact Us" description={`Contact ${SITE.name} on WhatsApp at ${SITE.whatsappDisplay} or on Instagram @${SITE.handle}.`} path="/contact" />
      <PageHeader
        eyebrow="We’re here to help"
        title="Contact us"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        intro="The quickest way to reach us is WhatsApp. Ask about a piece, an order or a gift and we’ll reply in the chat."
      />
      <div className="container-luxe py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-4 lg:col-span-5">
            <a href={whatsappUrl(`Hello ${SITE.name}!`)} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-5 border border-line p-6 transition hover:border-ink">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#1f5f46]/10 text-[#1f5f46]">
                <WhatsAppIcon size={22} />
              </span>
              <span>
                <span className="block text-[11px] uppercase tracking-[0.2em] text-subtle">WhatsApp</span>
                <span className="mt-1 block font-serif text-[26px] leading-tight">{SITE.whatsappDisplay}</span>
                <span className="mt-1 block text-[14px] text-muted">Orders, questions and gifting help</span>
              </span>
            </a>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-5 border border-line p-6 transition hover:border-ink">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold/10 text-gold-dark">
                <InstagramIcon size={22} />
              </span>
              <span>
                <span className="block text-[11px] uppercase tracking-[0.2em] text-subtle">Instagram</span>
                <span className="mt-1 block font-serif text-[26px] leading-tight">@{SITE.handle}</span>
                <span className="mt-1 block text-[14px] text-muted">New arrivals and styling ideas</span>
              </span>
            </a>
            {SITE.email && (
              <a href={`mailto:${SITE.email}`} className="flex items-start gap-5 border border-line p-6 transition hover:border-ink">
                <MessageCircle size={22} strokeWidth={1.3} className="mt-3 text-gold-dark" />
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.2em] text-subtle">Email</span>
                  <span className="mt-1 block font-serif text-[24px]">{SITE.email}</span>
                </span>
              </a>
            )}
            <div className="flex items-start gap-4 p-6 text-[14px] text-muted">
              <Clock size={18} strokeWidth={1.3} className="mt-0.5 shrink-0 text-gold" />
              <p>
                Have a question about an order? Mention your order reference (it starts with “OC-”) so we can find it quickly.
                You may also find your answer in our <Link to="/faq" className="text-gold-dark underline underline-offset-4">FAQ</Link>.
              </p>
            </div>
          </div>

          <form onSubmit={submit} noValidate className="border border-line bg-porcelain p-6 sm:p-10 lg:col-span-7">
            <h2 className="text-[30px]">Send us a message</h2>
            <p className="mt-2 text-[14px] text-muted">This opens WhatsApp with your message ready to send.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="ct-name" className="field-label">Your name</label>
                <input
                  id="ct-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  className={cn('field', errors.name && 'field-error')}
                />
                {errors.name && <p className="mt-1.5 text-[12.5px] text-danger" role="alert">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="ct-topic" className="field-label">Topic</label>
                <select id="ct-topic" value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} className="field">
                  {TOPICS.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="ct-message" className="field-label">Message</label>
                <textarea
                  id="ct-message"
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  aria-invalid={!!errors.message}
                  className={cn('field resize-y', errors.message && 'field-error')}
                  placeholder="How can we help?"
                />
                {errors.message && <p className="mt-1.5 text-[12.5px] text-danger" role="alert">{errors.message}</p>}
              </div>
            </div>
            <button type="submit" className="btn-whatsapp mt-8 w-full sm:w-auto">
              <WhatsAppIcon size={17} /> Send on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </>
  )
}
