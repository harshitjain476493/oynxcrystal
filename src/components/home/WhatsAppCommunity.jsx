import { useState } from 'react'
import { SITE } from '../../config/site'
import { openWhatsApp, whatsappUrl } from '../../utils/whatsapp'
import { WhatsAppIcon } from '../icons/BrandIcons'
import { useToast } from '../../context/ToastContext'
import Reveal from '../ui/Reveal'

/**
 * Stand-in for a newsletter: there is no email service, so sign-ups go to WhatsApp.
 * The customer sends the message themselves; nothing is stored by this site.
 */
export default function WhatsAppCommunity() {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const { toast } = useToast()

  const submit = (e) => {
    e.preventDefault()
    if (name.trim().length < 2) {
      setError('Please enter your name.')
      return
    }
    setError('')
    openWhatsApp(whatsappUrl(`Hello ${SITE.name}! I'm ${name.trim()}. Please add me to your updates for new arrivals and offers.`))
    toast('WhatsApp opened. Send the message to join our updates.', { type: 'info' })
    setName('')
  }

  return (
    <section className="bg-ink py-20 text-ivory lg:py-28">
      <div className="container-luxe grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold-light">The inner circle</p>
          <h2 className="display mt-5 text-[40px] text-ivory sm:text-[56px]">Be first to see new arrivals.</h2>
          <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-ivory/70">
            Join our WhatsApp updates for new drops and offers, or message us any time for help choosing the perfect piece.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="border border-ivory/15 p-6 sm:p-10">
            <label htmlFor="community-name" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-ivory/80">
              Your name
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="community-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ananya"
                autoComplete="given-name"
                aria-invalid={!!error}
                aria-describedby={error ? 'community-error' : undefined}
                className="min-h-12 flex-1 border border-ivory/25 bg-transparent px-4 text-[15px] text-ivory outline-none placeholder:text-ivory/40 focus:border-gold-light"
              />
              <button type="submit" className="btn-gold shrink-0">
                <WhatsAppIcon size={17} /> Join on WhatsApp
              </button>
            </div>
            {error && <p id="community-error" className="mt-2 text-[13px] text-[#e7a59c]">{error}</p>}
            <p className="mt-5 text-[12.5px] leading-relaxed text-ivory/50">
              This opens WhatsApp with a short message to {SITE.whatsappDisplay}. Message us any time if you no longer want updates.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
