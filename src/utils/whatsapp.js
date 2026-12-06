import { SITE } from '../config/site'
import { formatPricePlain } from './currency'
import { orderTotals, lineTotal } from './pricing'

/** Build a click-to-chat URL: https://wa.me/<number>?text=<encoded> */
export const whatsappUrl = (message = '', number = SITE.whatsappNumber) => {
  const base = `https://wa.me/${number}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/** Short human-friendly reference, e.g. OC-061226-4821 */
export const createOrderRef = (date = new Date()) => {
  const d = String(date.getDate()).padStart(2, '0')
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const y = String(date.getFullYear()).slice(-2)
  const rand = Math.floor(1000 + Math.random() * 9000)
  return `OC-${d}${m}${y}-${rand}`
}

const variantText = (variants) =>
  variants && Object.keys(variants).length
    ? Object.entries(variants)
        .map(([k, v]) => `${k}: ${v}`)
        .join(', ')
    : ''

/**
 * Structured order message sent to the business on WhatsApp.
 * @param {{customer: object, items: array, orderRef?: string}} order
 */
export const buildOrderMessage = ({ customer, items, orderRef, quote = null }) => {
  const { subtotal, shipping, total } = orderTotals(items, quote)
  const lines = []

  lines.push(`Hello ${SITE.name}!`)
  lines.push('I would like to place an order.')
  if (orderRef) lines.push(`Order ref: ${orderRef}`)
  lines.push('')
  lines.push('*CUSTOMER DETAILS:*')
  lines.push(`Name: ${customer.name}`)
  lines.push(`Phone: ${customer.phone}`)
  if (customer.email) lines.push(`Email: ${customer.email}`)
  lines.push(`Address: ${customer.address}`)
  lines.push(`Area/Locality: ${customer.locality}`)
  lines.push(`City: ${customer.city}`)
  lines.push(`State: ${customer.state}`)
  lines.push(`PIN: ${customer.pin}`)
  lines.push('')
  lines.push('*ORDER SUMMARY:*')
  items.forEach((item, i) => {
    lines.push(`${i + 1}. ${item.name}`)
    const v = variantText(item.variants)
    if (v) lines.push(`   ${v}`)
    lines.push(`   Quantity: ${item.quantity}`)
    lines.push(`   Price: ${formatPricePlain(item.price)} each`)
    lines.push(`   Item total: ${formatPricePlain(lineTotal(item))}`)
  })
  lines.push('')
  lines.push(`Subtotal: ${formatPricePlain(subtotal)}`)
  if (shipping == null) {
    lines.push('Shipping: to be confirmed')
    lines.push(`Estimated total: ${formatPricePlain(total)} + shipping`)
  } else {
    lines.push(`Shipping (estimate${quote?.days ? `, ${quote.days}` : ''}): ${shipping === 0 ? 'Free' : formatPricePlain(shipping)}`)
    lines.push(`Estimated total: ${formatPricePlain(total)}`)
  }
  if (customer.notes?.trim()) {
    lines.push('')
    lines.push('*INSTRUCTIONS:*')
    lines.push(customer.notes.trim())
  }
  lines.push('')
  lines.push('Please confirm product availability, shipping charges and payment instructions.')
  lines.push('Thank you!')
  return lines.join('\n')
}

/** Message used by "Ask on WhatsApp" buttons on product pages. */
export const buildProductEnquiry = (product, url) =>
  `Hello ${SITE.name}! I have a question about "${product.name}" (${formatPricePlain(product.price)}).${url ? `\n${url}` : ''}`

/**
 * Opens WhatsApp. Must be called directly inside a click/submit handler so
 * mobile browsers do not block it. Falls back to same-tab navigation if a
 * pop-up blocker stops the new tab.
 */
export const openWhatsApp = (url) => {
  const win = window.open(url, '_blank', 'noopener,noreferrer')
  if (!win) window.location.href = url
  return url
}
