/**
 * ONYX CRYSTALS — live Shiprocket shipping rates, as a free Cloudflare Worker.
 * GitHub Pages can't keep secrets, so this small service holds the Shiprocket API login
 * and answers: GET https://<your-worker>.workers.dev/?pin=452001&weight=0.5&from=452009
 *
 * Setup (see ADMIN-GUIDE.md): use the Deploy to Cloudflare button in README.md (or paste this file into a new Worker) and add two
 * secret variables: SHIPROCKET_EMAIL and SHIPROCKET_PASSWORD (a Shiprocket *API user*).
 * Optional variable ALLOWED_ORIGIN, e.g. https://harshitjain476493.github.io, to only answer your shop.
 */
const API = 'https://apiv2.shiprocket.in/v1/external'
const PIN = /^[1-9]\d{5}$/

let token = null
let tokenAt = 0

async function getToken(env, force = false) {
  if (!force && token && Date.now() - tokenAt < 9 * 24 * 3600 * 1000) return token
  const res = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: env.SHIPROCKET_EMAIL, password: env.SHIPROCKET_PASSWORD }),
  })
  if (!res.ok) throw new Error(`login ${res.status}`)
  const data = await res.json()
  if (!data.token) throw new Error('login: no token')
  token = data.token
  tokenAt = Date.now()
  return token
}

async function serviceability(env, pickup, delivery, weight, retry = true) {
  const qs = new URLSearchParams({ pickup_postcode: pickup, delivery_postcode: delivery, weight: String(weight), cod: '0' })
  const res = await fetch(`${API}/courier/serviceability/?${qs}`, {
    headers: { Authorization: `Bearer ${await getToken(env)}`, 'Content-Type': 'application/json' },
  })
  if (res.status === 401 && retry) {
    await getToken(env, true)
    return serviceability(env, pickup, delivery, weight, false)
  }
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`serviceability ${res.status}`)
  return res.json()
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || ''
    const allowed = env.ALLOWED_ORIGIN || '*'
    const cors = { 'Access-Control-Allow-Origin': allowed === '*' ? '*' : allowed, Vary: 'Origin' }
    const json = (body, status = 200, cache = 0) =>
      new Response(JSON.stringify(body), {
        status,
        headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': cache ? `public, max-age=${cache}` : 'no-store' },
      })
    if (req.method === 'OPTIONS') return new Response(null, { headers: { ...cors, 'Access-Control-Allow-Methods': 'GET' } })
    if (allowed !== '*' && origin && origin !== allowed) return json({ ok: false, reason: 'forbidden' }, 403)

    const url = new URL(req.url)
    const pin = url.searchParams.get('pin') || ''
    const base = url.searchParams.get('from') || ''
    const weight = Math.min(30, Math.max(0.5, Number(url.searchParams.get('weight')) || 0.5))
    if (!PIN.test(pin) || !PIN.test(base)) return json({ ok: false, reason: 'invalid_pincode' }, 400)
    if (!env.SHIPROCKET_EMAIL || !env.SHIPROCKET_PASSWORD) return json({ ok: false, reason: 'not_configured' })

    try {
      const data = await serviceability(env, base, pin, Math.round(weight * 100) / 100)
      const couriers = (data?.data?.available_courier_companies || []).filter((c) => Number(c.rate) > 0)
      if (!couriers.length) return json({ ok: false, reason: 'not_serviceable' }, 200, 3600)
      const best = couriers.reduce((a, b) => (Number(b.rate) < Number(a.rate) ? b : a))
      const days = Number(best.estimated_delivery_days) || null
      return json(
        { ok: true, fee: Math.ceil(Number(best.rate)), days: days ? `${days}–${days + 2} days` : best.etd ? `by ${best.etd}` : '', courier: best.courier_name || '' },
        200,
        3600,
      )
    } catch (err) {
      console.error('shipping-rate', err.message)
      return json({ ok: false, reason: 'error' }, 502)
    }
  },
}
