import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react'
import Seo from '../components/Seo'
import { WhatsAppIcon } from '../components/icons/BrandIcons'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { session } from '../utils/storage'
import { formatPrice } from '../utils/currency'
import { SITE } from '../config/site'

/** Hand-off screen after WhatsApp opens. Never claims the order is confirmed or paid. */
export default function OrderSent() {
  const order = session.get('last-order', null)
  const { items, clearCart } = useCart()
  const { toast } = useToast()
  const [cleared, setCleared] = useState(false)

  if (!order) return <Navigate to="/cart" replace />

  const steps = [
    { title: 'Send the message', text: 'In WhatsApp, tap send. Your order details are already written for you.' },
    { title: 'We confirm your order', text: 'We reply to confirm availability, shipping charges and the final amount.' },
    { title: 'Pay and relax', text: 'We share payment instructions in the chat, then prepare your order for dispatch.' },
  ]

  return (
    <>
      <Seo title="Send your order on WhatsApp" path="/order-sent" noindex />
      <div className="container-luxe py-14 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#1f5f46]/10 text-[#1f5f46]">
            <WhatsAppIcon size={30} />
          </span>
          <p className="eyebrow mt-8">Almost there{order.name ? `, ${order.name.split(' ')[0]}` : ''}</p>
          <h1 className="display mt-4 text-[42px] sm:text-[58px]">Send your order on WhatsApp</h1>
          <p className="mx-auto mt-5 max-w-lg text-[15.5px] leading-relaxed text-muted">
            We’ve opened WhatsApp with your order <strong className="font-medium text-ink">{order.orderRef}</strong>. Your order is not placed
            until you send the message, and it is confirmed only when we reply.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={order.url} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon size={18} /> Open WhatsApp again
            </a>
            <Link to="/checkout" className="btn-outline">
              <RotateCcw size={15} strokeWidth={1.4} /> Edit details
            </Link>
          </div>
          <p className="mt-4 text-[12.5px] text-subtle">
            WhatsApp didn’t open? Tap “Open WhatsApp again”, or message us at {SITE.whatsappDisplay} with your order reference.
          </p>
        </div>

        <ol className="mx-auto mt-16 grid max-w-4xl gap-px bg-line sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-ivory p-7 text-center">
              <span className="font-serif text-[34px] text-gold">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="mt-2 text-[22px]">{s.title}</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-14 max-w-2xl border border-line bg-porcelain p-6 sm:p-8">
          <div className="flex items-baseline justify-between">
            <h2 className="text-[24px]">Order {order.orderRef}</h2>
            <span className="text-[12px] uppercase tracking-[0.16em] text-subtle">Awaiting your message</span>
          </div>
          <ul className="mt-5 divide-y divide-line">
            {order.items.map((i) => (
              <li key={i.key} className="flex justify-between gap-4 py-3 text-[14px]">
                <span>
                  {i.name} <span className="text-muted">× {i.quantity}</span>
                </span>
                <span className="tabular-nums">{formatPrice(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex justify-between border-t border-line pt-4 text-[14px]">
            <span className="text-muted">Estimated total</span>
            <span className="font-medium tabular-nums">
              {formatPrice(order.totals.total)}
              {order.totals.shipping == null && <span className="ml-1 text-[12px] font-normal text-muted">+ shipping</span>}
            </span>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-2xl text-center">
          {items.length > 0 && !cleared ? (
            <div className="border border-dashed border-beige p-6">
              <p className="text-[14.5px] text-charcoal">Sent your message? You can clear your bag now.</p>
              <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    clearCart()
                    setCleared(true)
                    toast('Bag cleared. We’ll be in touch on WhatsApp.')
                  }}
                  className="btn-primary"
                >
                  <CheckCircle2 size={16} strokeWidth={1.5} /> I’ve sent it, clear my bag
                </button>
                <Link to="/cart" className="btn-outline">Keep my bag</Link>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <MessageCircle size={24} strokeWidth={1.2} className="text-gold" />
              <p className="mt-3 text-[14.5px] text-muted">Thank you for shopping with {SITE.name}. We’ll reply on WhatsApp soon.</p>
              <Link to="/shop" className="btn-outline mt-6">Continue shopping</Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
