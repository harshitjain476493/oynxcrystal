import { SHIPPING } from '../config/site'

/** All money maths in one place (integers in rupees). */
export const lineTotal = (item) => item.price * item.quantity

export const cartSubtotal = (items) => items.reduce((sum, item) => sum + lineTotal(item), 0)

export const cartCount = (items) => items.reduce((sum, item) => sum + item.quantity, 0)

/** Returns a number, or null when shipping is confirmed on WhatsApp. */
export const shippingFor = (subtotal) => {
  if (!SHIPPING.enabled) return null
  if (SHIPPING.freeAbove != null && subtotal >= SHIPPING.freeAbove) return 0
  return SHIPPING.flatFee
}

export const orderTotals = (items) => {
  const subtotal = cartSubtotal(items)
  const shipping = shippingFor(subtotal)
  return { subtotal, shipping, total: subtotal + (shipping ?? 0) }
}
