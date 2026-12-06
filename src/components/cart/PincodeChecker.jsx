import { useId, useState } from 'react'
import { Loader2, MapPin, Truck } from 'lucide-react'
import usePincode from '../../hooks/usePincode'
import useCartShipping from '../../hooks/useCartShipping'
import { formatPrice } from '../../utils/currency'
import { isValidPincode, shippingReady, SHIPPING_SETTINGS } from '../../utils/shipping'
import { cn } from '../../utils/cn'

const MESSAGES = {
  unserviceable: 'Our couriers don’t list this pincode yet. Message us on WhatsApp and we’ll find a way.',
  unavailable: 'We’ll confirm the delivery charge for this pincode on WhatsApp.',
}

/**
 * Lets a customer enter a pincode and see the delivery charge for `items`
 * (bag lines, or a single product line on the product page).
 * Hidden when shipping is switched off in the admin.
 */
export default function PincodeChecker({ items = [], className = '', compact = false }) {
  const [pin, setPin] = usePincode()
  const [draft, setDraft] = useState(pin)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(!pin)
  const { status, quote } = useCartShipping(items, editing ? '' : pin)
  const id = useId()

  if (!shippingReady()) return null

  const { freeAbove } = SHIPPING_SETTINGS
  const showResult = pin && !editing

  const submit = (e) => {
    e.preventDefault()
    const clean = draft.replace(/\D/g, '')
    if (!isValidPincode(clean)) {
      setError('Enter a valid 6-digit pincode.')
      return
    }
    setError('')
    setPin(clean)
    setEditing(false)
  }

  return (
    <div className={cn('text-[14px]', className)}>
      {showResult ? (
        <div className="flex items-start gap-3" aria-live="polite">
          {status === 'loading' ? (
            <Loader2 size={18} strokeWidth={1.4} className="mt-0.5 shrink-0 animate-spin text-gold-dark" />
          ) : (
            <Truck size={18} strokeWidth={1.4} className="mt-0.5 shrink-0 text-gold-dark" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-ink">
              Delivery to <span className="tabular-nums">{pin}</span>
              {status === 'loading' && <span className="text-muted">: checking…</span>}
              {quote && (
                <>
                  :{' '}
                  <strong className="font-medium">
                    {quote.fee == null ? 'confirmed on WhatsApp' : quote.fee === 0 ? 'Free' : formatPrice(quote.fee)}
                  </strong>
                </>
              )}
            </p>
            {quote && (quote.days || quote.free) && (
              <p className="mt-0.5 text-[12.5px] text-muted">
                {quote.days ? `Estimated ${quote.days}` : ''}
                {quote.days && quote.free ? ' · ' : ''}
                {quote.free ? `free on orders of ${formatPrice(freeAbove)}+` : ''}
              </p>
            )}
            {MESSAGES[status] && <p className="mt-0.5 text-[12.5px] text-muted">{MESSAGES[status]}</p>}
            {!compact && quote && !quote.free && freeAbove != null && quote.fee != null && (
              <p className="mt-0.5 text-[12.5px] text-muted">Free shipping on orders of {formatPrice(freeAbove)} or more.</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              setDraft(pin)
              setEditing(true)
            }}
            className="min-h-11 shrink-0 px-1 text-[12px] uppercase tracking-[0.14em] text-gold-dark underline-offset-4 hover:underline"
          >
            Change
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          <label htmlFor={id} className="field-label flex items-center gap-2">
            <MapPin size={13} strokeWidth={1.6} /> Check delivery charge
          </label>
          <div className="flex">
            <input
              id={id}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value.replace(/\D/g, '').slice(0, 6))
                if (error) setError('')
              }}
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="Enter pincode"
              maxLength={6}
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-err` : undefined}
              className={cn('field min-w-0 flex-1', error && 'field-error')}
            />
            <button type="submit" className="btn-primary shrink-0 px-5">Check</button>
          </div>
          {error && (
            <p id={`${id}-err`} role="alert" className="mt-1.5 text-[12.5px] text-danger">{error}</p>
          )}
        </form>
      )}
      {!compact && quote && SHIPPING_SETTINGS.note && <p className="mt-2 text-[12px] text-subtle">{SHIPPING_SETTINGS.note}</p>}
    </div>
  )
}
