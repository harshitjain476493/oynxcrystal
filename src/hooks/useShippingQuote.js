import { useEffect, useState } from 'react'
import { isValidPincode, rateQuote, shippingReady, SHIPPING_SETTINGS, zoneQuote } from '../utils/shipping'

// Raw Shiprocket results per "pin|weight", kept for this visit so pages don't re-ask.
const cache = new Map()

async function fetchRate(pin, weight) {
  const key = `${pin}|${weight}`
  if (!cache.has(key)) {
    const p = fetch(`${SHIPPING_SETTINGS.rateApiUrl}?${new URLSearchParams({ pin, weight, from: SHIPPING_SETTINGS.basePincode })}`)
      .then((r) => r.json())
      .catch(() => ({ ok: false, reason: 'error' }))
    cache.set(key, p)
    p.then((r) => r.reason === 'error' && cache.delete(key))
  }
  return cache.get(key)
}

/**
 * Delivery quote for a pincode.
 * status: 'off' | 'idle' (no pincode) | 'loading' | 'ready' | 'unserviceable' | 'unavailable'
 * quote: { pin, label, fee (number | null), days, free } when status is 'ready'
 */
export default function useShippingQuote(pin, subtotal, weightKg) {
  const ready = shippingReady()
  const valid = isValidPincode(pin)
  const live = ready && valid && SHIPPING_SETTINGS.mode === 'shiprocket' && !!SHIPPING_SETTINGS.rateApiUrl
  const [rate, setRate] = useState({ key: '', res: null })
  const key = `${pin}|${weightKg}`

  useEffect(() => {
    if (!live) return
    let on = true
    fetchRate(pin, weightKg).then((res) => on && setRate({ key, res }))
    return () => {
      on = false
    }
  }, [live, pin, weightKg, key])

  if (!ready) return { status: 'off', quote: null }
  if (!valid) return { status: 'idle', quote: null }
  if (!live) {
    const q = zoneQuote(pin, subtotal)
    return q ? { status: 'ready', quote: q } : { status: 'unavailable', quote: null }
  }
  if (rate.key !== key) return { status: 'loading', quote: null }
  const res = rate.res
  if (res?.ok) return { status: 'ready', quote: rateQuote(pin, res, subtotal) }
  if (res?.reason === 'not_serviceable') return { status: 'unserviceable', quote: null }
  // Shiprocket not set up yet or unreachable: fall back to zone charges if any are filled in.
  const q = zoneQuote(pin, subtotal)
  return q ? { status: 'ready', quote: q } : { status: 'unavailable', quote: null }
}
