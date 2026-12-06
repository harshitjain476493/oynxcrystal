/** All money maths in one place (integers in rupees). */
export const lineTotal = (item) => item.price * item.quantity

export const cartSubtotal = (items) => items.reduce((sum, item) => sum + lineTotal(item), 0)

export const cartCount = (items) => items.reduce((sum, item) => sum + item.quantity, 0)

/**
 * quote comes from useShippingQuote. shipping is a number, or null when it will be
 * confirmed on WhatsApp (checker off, no pincode yet, or no rate for that pincode).
 */
export const orderTotals = (items, quote = null) => {
  const subtotal = cartSubtotal(items)
  const shipping = quote?.fee ?? null
  return { subtotal, shipping, total: subtotal + (shipping ?? 0), quote }
}
