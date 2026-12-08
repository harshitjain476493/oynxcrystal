import settings from '../content/settings/shipping.json'

/**
 * Zone-based shipping by Indian pincode. Edited in the admin (Settings → Shipping),
 * stored in src/content/settings/shipping.json.
 *
 * Zones, compared with the shop's base pincode:
 *  - local:    same first 3 digits (same sorting district / city area)
 *  - state:    same postal circle (roughly the same state)
 *  - remote:   J&K, Ladakh, North-East, Sikkim, Andaman & Nicobar, Lakshadweep
 *  - national: everywhere else in India
 */

const num = (v) => (v === '' || v == null || Number.isNaN(Number(v)) ? null : Number(v))
const zone = (z = {}) => ({ fee: num(z.fee), days: String(z.days || '').trim() })

export const SHIPPING_SETTINGS = {
  enabled: !!settings.enabled,
  mode: settings.mode === 'zones' ? 'zones' : 'shiprocket',
  parcelWeightKg: num(settings.parcelWeightKg) ?? 0.5,
  itemWeightKg: num(settings.itemWeightKg) ?? 0.1,
  basePincode: String(settings.basePincode || '').trim(),
  freeAbove: num(settings.freeAbove),
  zones: {
    local: zone(settings.local),
    state: zone(settings.state),
    national: zone(settings.national),
    remote: zone(settings.remote),
  },
  note: settings.note || '',
  // Address of the live-rate service (a free Cloudflare Worker, see ADMIN-GUIDE.md). Empty = zone charges only.
  rateApiUrl: String(settings.rateApiUrl || import.meta.env.VITE_SHIPPING_API || '').trim(),
}

export const isValidPincode = (pin) => /^[1-9]\d{5}$/.test(String(pin || ''))

// Postal circles by first two digits (India Post). Pincodes in the same group count as "same state".
const CIRCLES = [
  ['Delhi', ['11']],
  ['Haryana', ['12', '13']],
  ['Punjab & Chandigarh', ['14', '15', '16']],
  ['Himachal Pradesh', ['17']],
  ['Jammu & Kashmir', ['18', '19']],
  ['Uttar Pradesh & Uttarakhand', ['20', '21', '22', '23', '24', '25', '26', '27', '28']],
  ['Rajasthan', ['30', '31', '32', '33', '34']],
  ['Gujarat', ['36', '37', '38', '39']],
  ['Maharashtra & Goa', ['40', '41', '42', '43', '44']],
  ['Madhya Pradesh', ['45', '46', '47', '48']],
  ['Chhattisgarh', ['49']],
  ['Telangana', ['50']],
  ['Andhra Pradesh', ['51', '52', '53']],
  ['Karnataka', ['56', '57', '58', '59']],
  ['Tamil Nadu & Puducherry', ['60', '61', '62', '63', '64']],
  ['Kerala', ['67', '68', '69']],
  ['West Bengal', ['70', '71', '72', '73', '74']],
  ['Odisha', ['75', '76', '77']],
  ['Assam', ['78']],
  ['North-East', ['79']],
  ['Bihar & Jharkhand', ['80', '81', '82', '83', '84', '85']],
]
const circleOf = (pin) => CIRCLES.find(([, p]) => p.includes(pin.slice(0, 2)))?.[0] ?? null

const isRemote = (pin) =>
  /^(18|19|78|79)/.test(pin) || // J&K, Ladakh, Assam, North-East
  /^737/.test(pin) || // Sikkim
  /^744/.test(pin) || // Andaman & Nicobar
  /^6825[5-9]/.test(pin) // Lakshadweep

export const ZONE_LABELS = {
  local: 'Local delivery',
  state: 'Within the state',
  national: 'Rest of India',
  remote: 'Remote area',
}

export function zoneFor(pin, base = SHIPPING_SETTINGS.basePincode) {
  if (!isValidPincode(pin)) return null
  if (isValidPincode(base)) {
    if (pin.slice(0, 3) === base.slice(0, 3)) return 'local'
    if (isRemote(pin) && !isRemote(base)) return 'remote'
    const a = circleOf(pin)
    if (a && a === circleOf(base)) return 'state'
  } else if (isRemote(pin)) return 'remote'
  return 'national'
}

const hasZoneFees = () => Object.values(SHIPPING_SETTINGS.zones).some((z) => z.fee != null)

/** Is the checker switched on and filled in enough to quote? */
export const shippingReady = () => {
  const s = SHIPPING_SETTINGS
  if (!s.enabled || !isValidPincode(s.basePincode)) return false
  return (s.mode === 'shiprocket' && !!s.rateApiUrl) || hasZoneFees()
}

const applyFree = (fee, subtotal) => {
  const { freeAbove } = SHIPPING_SETTINGS
  const free = fee != null && freeAbove != null && subtotal >= freeAbove
  return { fee: free ? 0 : fee, baseFee: fee, free }
}

/** Zone quote (also the fallback when Shiprocket can't be reached). */
export function zoneQuote(pin, subtotal = 0) {
  const z = zoneFor(pin)
  if (!z || !hasZoneFees()) return null
  const { fee, days } = SHIPPING_SETTINGS.zones[z]
  return { pin, source: 'zones', label: ZONE_LABELS[z], days, ...applyFree(fee, subtotal) }
}

/** Turn a raw Shiprocket rate (from /api/shipping-rate) into a quote. */
export function rateQuote(pin, rate, subtotal = 0) {
  return { pin, source: 'shiprocket', label: rate.courier ? `via ${rate.courier}` : 'Courier', days: rate.days || '', ...applyFree(rate.fee, subtotal) }
}

/** Parcel weight in kg for Shiprocket: per-item weights, never below the minimum parcel weight. */
export function parcelWeight(lines) {
  const { parcelWeightKg, itemWeightKg } = SHIPPING_SETTINGS
  const sum = lines.reduce((kg, l) => kg + l.quantity * (l.shippingWeightKg ?? itemWeightKg), 0)
  return Math.round(Math.max(parcelWeightKg, sum) * 100) / 100
}
