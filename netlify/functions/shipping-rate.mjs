/**
 * GET /api/shipping-rate?pin=452001&weight=0.5
 * Asks Shiprocket for courier rates from the shop's base pincode to the customer's pincode
 * and returns the cheapest one. Shiprocket login details stay on the server, in Netlify
 * environment variables SHIPROCKET_EMAIL and SHIPROCKET_PASSWORD (a Shiprocket API user).
 */
import settings from '../../src/content/settings/shipping.json' with { type: 'json' }

const API = 'https://apiv2.shiprocket.in/v1/external'
const PIN = /^[1-9]\d{5}$/

// Shiprocket tokens last 10 days; reuse one per warm function instance for up to 9 days.
let token = null
let tokenAt = 0

async function getToken(force = false) {
  if (!force && token && Date.now() - tokenAt < 9 * 24 * 3600 * 1000) return token
  const res = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: process.env.SHIPROCKET_EMAIL, password: process.env.SHIPROCKET_PASSWORD }),
  })
  if (!res.ok) throw new Error(`login ${res.status}`)
  const data = await res.json()
  if (!data.token) throw new Error('login: no token')
  token = data.token
  tokenAt = Date.now()
  return token
}

async function serviceability(pickup, delivery, weight, retry = true) {
  const qs = new URLSearchParams({ pickup_postcode: pickup, delivery_postcode: delivery, weight: String(weight), cod: '0' })
  const res = await fetch(`${API}/courier/serviceability/?${qs}`, {
    headers: { Authorization: `Bearer ${await getToken()}`, 'Content-Type': 'application/json' },
  })
  if (res.status === 401 && retry) {
    await getToken(true)
    return serviceability(pickup, delivery, weight, false)
  }
  if (res.status === 404) return null // not serviceable
  if (!res.ok) throw new Error(`serviceability ${res.status}`)
  return res.json()
}

const json = (body, status = 200, cache = 0) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': cache ? `public, max-age=${cache}` : 'no-store',
    },
  })

export default async (req) => {
  const url = new URL(req.url)
  const pin = url.searchParams.get('pin') || ''
  const weight = Math.min(30, Math.max(0.5, Number(url.searchParams.get('weight')) || 0.5))
  const base = String(settings.basePincode || '')

  if (!PIN.test(pin)) return json({ ok: false, reason: 'invalid_pincode' }, 400)
  if (!PIN.test(base) || !process.env.SHIPROCKET_EMAIL || !process.env.SHIPROCKET_PASSWORD) {
    return json({ ok: false, reason: 'not_configured' })
  }

  try {
    const data = await serviceability(base, pin, Math.round(weight * 100) / 100)
    const couriers = (data?.data?.available_courier_companies || []).filter((c) => Number(c.rate) > 0)
    if (!couriers.length) return json({ ok: false, reason: 'not_serviceable' }, 200, 3600)
    const best = couriers.reduce((a, b) => (Number(b.rate) < Number(a.rate) ? b : a))
    const days = Number(best.estimated_delivery_days) || null
    return json(
      {
        ok: true,
        fee: Math.ceil(Number(best.rate)),
        days: days ? `${days}–${days + 2} days` : best.etd ? `by ${best.etd}` : '',
        courier: best.courier_name || '',
      },
      200,
      3600,
    )
  } catch (err) {
    console.error('shipping-rate', err.message)
    return json({ ok: false, reason: 'error' }, 502)
  }
}

export const config = { path: '/api/shipping-rate' }
