const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

/** 1499 -> "₹1,499" */
export const formatPrice = (value) => inr.format(Math.round(Number(value) || 0))

/** Plain version for WhatsApp text: 1499 -> "₹1,499" */
export const formatPricePlain = (value) => `₹${Math.round(Number(value) || 0).toLocaleString('en-IN')}`

export const discountPercent = (price, originalPrice) =>
  originalPrice && originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0
