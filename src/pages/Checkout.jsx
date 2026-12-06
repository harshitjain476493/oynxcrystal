import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Lock, ShoppingBag } from 'lucide-react'
import Seo from '../components/Seo'
import Breadcrumbs from '../components/Breadcrumbs'
import OrderSummary from '../components/cart/OrderSummary'
import { AccordionItem } from '../components/ui/Accordion'
import { WhatsAppIcon } from '../components/icons/BrandIcons'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { INDIAN_STATES } from '../data/indianStates'
import { validateCheckout, normalisePhone } from '../utils/validation'
import { buildOrderMessage, createOrderRef, openWhatsApp, whatsappUrl } from '../utils/whatsapp'
import { orderTotals } from '../utils/pricing'
import { isValidPincode } from '../utils/shipping'
import usePincode from '../hooks/usePincode'
import useCartShipping from '../hooks/useCartShipping'
import { storage, session } from '../utils/storage'
import { cn } from '../utils/cn'

const EMPTY = { name: '', phone: '', email: '', address: '', locality: '', city: '', state: '', pin: '', notes: '' }
const ORDER = ['name', 'phone', 'email', 'address', 'locality', 'city', 'state', 'pin']

function Field({ id, label, error, optional, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label} {optional ? <span className="font-normal normal-case tracking-normal text-subtle">(optional)</span> : <span className="text-gold-dark" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[12.5px] text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Checkout() {
  const { items } = useCart()
  const { toast } = useToast()
  const navigate = useNavigate()
  const saved = storage.get('customer', null)
  const [savedPin, setSavedPin] = usePincode()
  const [form, setForm] = useState(() => {
    const f = { ...EMPTY, ...(saved || {}), notes: '' }
    if (isValidPincode(savedPin)) f.pin = savedPin
    return f
  })
  const [remember, setRemember] = useState(!!saved)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const refs = useRef({})

  const set = (key) => (e) => {
    const value = e.target.value
    const next = key === 'pin' ? value.replace(/\D/g, '').slice(0, 6) : value
    setForm((f) => ({ ...f, [key]: next }))
    if (key === 'pin' && isValidPincode(next)) setSavedPin(next)
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const customer = useMemo(() => ({ ...form, phone: normalisePhone(form.phone) || form.phone.trim() }), [form])
  const shippingState = useCartShipping(items, isValidPincode(form.pin) ? form.pin : '')
  const quote = shippingState.quote
  const preview = useMemo(() => buildOrderMessage({ customer, items, quote, orderRef: 'OC-XXXXXX-XXXX' }), [customer, items, quote])

  const submit = (e) => {
    e.preventDefault()
    if (!items.length) {
      toast('Your bag is empty. Add a piece before checking out.', { type: 'info' })
      return
    }
    const errs = validateCheckout(form)
    setErrors(errs)
    const first = ORDER.find((k) => errs[k])
    if (first) {
      refs.current[first]?.focus()
      toast('Please check the highlighted details.', { type: 'info' })
      return
    }

    setSubmitting(true)
    const clean = Object.fromEntries(Object.entries(customer).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]))
    const orderRef = createOrderRef()
    const message = buildOrderMessage({ customer: clean, items, orderRef, quote })
    const url = whatsappUrl(message)

    if (remember) {
      const { notes, ...rest } = clean
      storage.set('customer', rest)
    } else {
      storage.remove('customer')
    }

    session.set('last-order', {
      orderRef,
      url,
      name: clean.name,
      items: items.map(({ key, name, quantity, price, variants, image }) => ({ key, name, quantity, price, variants, image })),
      totals: orderTotals(items, quote),
      createdAt: Date.now(),
    })

    // Open WhatsApp directly from the submit event so mobile browsers allow it.
    openWhatsApp(url)
    // The bag is NOT cleared here; the customer chooses on the next screen.
    navigate('/order-sent')
  }

  if (!items.length) {
    return (
      <div className="container-luxe flex flex-col items-center py-24 text-center lg:py-32">
        <Seo title="Checkout" path="/checkout" noindex />
        <ShoppingBag size={40} strokeWidth={0.9} className="text-gold" />
        <h1 className="display mt-6 text-[44px]">Your bag is empty</h1>
        <p className="mt-3 max-w-sm text-[15px] text-muted">Add a piece to your bag to place an order.</p>
        <Link to="/shop" className="btn-primary mt-10">Shop the collection</Link>
      </div>
    )
  }

  const input = (key, props = {}) => ({
    id: `co-${key}`,
    ref: (el) => (refs.current[key] = el),
    value: form[key],
    onChange: set(key),
    'aria-invalid': !!errors[key],
    'aria-describedby': errors[key] ? `co-${key}-error` : undefined,
    className: cn('field', errors[key] && 'field-error'),
    ...props,
  })

  return (
    <>
      <Seo title="Checkout" path="/checkout" noindex />
      <div className="container-luxe py-8 lg:py-14">
        <Breadcrumbs items={[{ label: 'Bag', to: '/cart' }, { label: 'Checkout' }]} />
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h1 className="display text-[44px] sm:text-[60px]">Checkout</h1>
          <p className="inline-flex items-center gap-2 text-[12.5px] text-muted">
            <Lock size={13} strokeWidth={1.6} /> Your details are only sent in the WhatsApp message you send.
          </p>
        </div>

        <form onSubmit={submit} noValidate className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-12 lg:col-span-7">
            <section aria-labelledby="contact-h">
              <h2 id="contact-h" className="flex items-baseline gap-3 text-[28px]">
                <span className="font-sans text-[12px] tracking-[0.2em] text-gold-dark">01</span> Contact details
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field id="co-name" label="Full name" error={errors.name} className="sm:col-span-2">
                  <input {...input('name', { autoComplete: 'name', placeholder: 'Your full name' })} />
                </Field>
                <Field id="co-phone" label="Mobile number" error={errors.phone}>
                  <input {...input('phone', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '10-digit mobile number' })} />
                </Field>
                <Field id="co-email" label="Email" optional error={errors.email}>
                  <input {...input('email', { type: 'email', inputMode: 'email', autoComplete: 'email', placeholder: 'you@example.com' })} />
                </Field>
              </div>
            </section>

            <section aria-labelledby="address-h">
              <h2 id="address-h" className="flex items-baseline gap-3 text-[28px]">
                <span className="font-sans text-[12px] tracking-[0.2em] text-gold-dark">02</span> Delivery address
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field id="co-address" label="House number and street" error={errors.address} className="sm:col-span-2">
                  <input {...input('address', { autoComplete: 'address-line1', placeholder: 'Flat / house no., building, street' })} />
                </Field>
                <Field id="co-locality" label="Area / locality" error={errors.locality} className="sm:col-span-2">
                  <input {...input('locality', { autoComplete: 'address-line2', placeholder: 'Area, colony or landmark' })} />
                </Field>
                <Field id="co-city" label="City" error={errors.city}>
                  <input {...input('city', { autoComplete: 'address-level2' })} />
                </Field>
                <Field id="co-state" label="State" error={errors.state}>
                  <select {...input('state', { autoComplete: 'address-level1' })}>
                    <option value="">Select state</option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </Field>
                <Field id="co-pin" label="PIN code" error={errors.pin}>
                  <input {...input('pin', { inputMode: 'numeric', autoComplete: 'postal-code', placeholder: '6 digits', maxLength: 6 })} />
                </Field>
              </div>
            </section>

            <section aria-labelledby="notes-h">
              <h2 id="notes-h" className="flex items-baseline gap-3 text-[28px]">
                <span className="font-sans text-[12px] tracking-[0.2em] text-gold-dark">03</span> Order instructions
              </h2>
              <div className="mt-6">
                <label htmlFor="co-notes" className="field-label">
                  Anything we should know? <span className="font-normal normal-case tracking-normal text-subtle">(optional)</span>
                </label>
                <textarea
                  id="co-notes"
                  rows={4}
                  value={form.notes}
                  onChange={set('notes')}
                  maxLength={500}
                  placeholder="Gift message, preferred delivery time, a design preference for mystery boxes…"
                  className="field resize-y"
                />
              </div>
              <label className="mt-5 flex cursor-pointer items-start gap-3 text-[14px] text-charcoal">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="mt-1 h-4 w-4 accent-[#2d2824]" />
                <span>Remember my details on this device for next time</span>
              </label>
            </section>

            <div className="hidden lg:block">
              <AccordionItem title="Preview your WhatsApp message">
                <pre className="max-h-80 overflow-auto bg-porcelain p-4 font-sans text-[13px] leading-relaxed whitespace-pre-wrap text-charcoal">{preview}</pre>
              </AccordionItem>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <OrderSummary items={items} showItems shippingState={shippingState}>
                <button type="submit" disabled={submitting} className="btn-whatsapp mt-7 w-full">
                  <WhatsAppIcon size={18} /> Place order on WhatsApp
                </button>
                <div className="mt-5 space-y-2 text-[12.5px] leading-relaxed text-muted">
                  <p>
                    WhatsApp will open with your order already written. <strong className="font-medium text-charcoal">Your order is placed once you send that message.</strong>
                  </p>
                  <p>We will reply to confirm availability, shipping charges and payment instructions. No payment is taken on this website.</p>
                </div>
              </OrderSummary>
              <Link to="/cart" className="mt-5 inline-flex min-h-11 items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-charcoal link-underline">
                <ArrowLeft size={14} strokeWidth={1.4} /> Back to bag
              </Link>
              <div className="lg:hidden">
                <AccordionItem title="Preview your WhatsApp message">
                  <pre className="max-h-80 overflow-auto bg-porcelain p-4 font-sans text-[13px] leading-relaxed whitespace-pre-wrap text-charcoal">{preview}</pre>
                </AccordionItem>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}
