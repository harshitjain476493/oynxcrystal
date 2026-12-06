import { SITE } from '../config/site'

/** Native share sheet on mobile, clipboard copy elsewhere. Returns 'shared' | 'copied' | 'failed'. */
export async function shareProduct(product) {
  const url = `${SITE.url}/product/${product.slug}`
  const data = { title: `${product.name} | ${SITE.name}`, text: product.name, url }
  try {
    if (navigator.share) {
      await navigator.share(data)
      return 'shared'
    }
  } catch (e) {
    if (e?.name === 'AbortError') return 'cancelled'
  }
  try {
    await navigator.clipboard.writeText(url)
    return 'copied'
  } catch {
    return 'failed'
  }
}
