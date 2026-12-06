/** Variant helpers. A product's variants look like [{ name, options: [string | {label, price, available}] }] */
export const optionLabel = (opt) => (typeof opt === 'string' ? opt : opt.label)
export const optionObj = (opt) => (typeof opt === 'string' ? { label: opt } : opt)

export const defaultSelection = (product) =>
  Object.fromEntries(
    (product.variants || []).map((v) => {
      const first = v.options.find((o) => optionObj(o).available !== false) ?? v.options[0]
      return [v.name, optionLabel(first)]
    }),
  )

/** Unit price after any variant-specific price override. */
export const priceFor = (product, selection = {}) => {
  let price = product.price
  for (const v of product.variants || []) {
    const opt = v.options.map(optionObj).find((o) => o.label === selection[v.name])
    if (opt?.price != null) price = opt.price
  }
  return price
}

export const itemKey = (productId, selection = {}) =>
  `${productId}|${Object.entries(selection)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join(';')}`
