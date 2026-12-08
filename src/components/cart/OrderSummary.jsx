import { formatPrice } from '../../utils/currency'
import { orderTotals } from '../../utils/pricing'
import useCartShipping from '../../hooks/useCartShipping'
import PincodeChecker from './PincodeChecker'
import { asset } from '../../utils/asset'

const PENDING = {
  idle: 'Enter your pincode',
  loading: 'Checking…',
  unserviceable: 'Confirmed on WhatsApp',
}

export default function OrderSummary({ items, children, showItems = false, shippingState, showChecker = false }) {
  const own = useCartShipping(items)
  const { status, quote } = shippingState || own
  const { subtotal, shipping, total } = orderTotals(items, quote)
  const pending = PENDING[status] || 'Confirmed on WhatsApp'
  const count = items.reduce((n, i) => n + i.quantity, 0)
  return (
    <div className="border border-line bg-porcelain p-6 sm:p-8">
      <h2 className="font-serif text-[26px]">Order summary</h2>
      {showItems && (
        <ul className="mt-6 space-y-4 border-b border-line pb-6">
          {items.map((i) => (
            <li key={i.key} className="flex gap-3">
              <div className="relative shrink-0">
                <img src={asset(i.image)} alt="" className="h-16 w-16 bg-cream object-cover" loading="lazy" />
                <span className="absolute -top-2 -right-2 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[10px] text-ivory tabular-nums">{i.quantity}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[14px] leading-snug text-ink">{i.name}</p>
                {Object.keys(i.variants || {}).length > 0 && (
                  <p className="text-[12px] text-muted">{Object.entries(i.variants).map(([k, v]) => `${k}: ${v}`).join(' · ')}</p>
                )}
                <p className="text-[12px] text-muted tabular-nums">
                  {i.quantity} × {formatPrice(i.price)}
                </p>
              </div>
              <p className="shrink-0 text-[14px] tabular-nums">{formatPrice(i.price * i.quantity)}</p>
            </li>
          ))}
        </ul>
      )}
      {showChecker && <PincodeChecker items={items} compact className="mt-6 border-b border-line pb-6" />}
      <dl className="mt-6 space-y-3 text-[14px]">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal ({count} {count === 1 ? 'item' : 'items'})</dt>
          <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">
            Shipping
            {quote && <span className="block text-[12px] text-subtle">To {quote.pin}{quote.days ? ` · ${quote.days}` : ''}</span>}
          </dt>
          <dd className="text-right">{shipping == null ? <span className="text-muted">{pending}</span> : shipping === 0 ? 'Free' : <span className="tabular-nums">{formatPrice(shipping)}</span>}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <dt className="text-[12px] uppercase tracking-[0.18em] text-ink">Estimated total</dt>
          <dd className="font-serif text-[28px] tabular-nums">
            {formatPrice(total)}
            {shipping == null && <span className="ml-1 font-sans text-[12px] text-muted">+ shipping</span>}
          </dd>
        </div>
      </dl>
      {children}
    </div>
  )
}
