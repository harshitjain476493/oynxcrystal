import { products } from '../data/products'
import { getCategory } from '../data/categories'

const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s]/g, ' ')

/** Simple weighted search across name, category, tags and description. */
export function searchProducts(query, list = products) {
  const terms = norm(query).split(/\s+/).filter(Boolean)
  if (!terms.length) return list
  return list
    .map((p) => {
      const name = norm(p.name)
      const cat = norm(`${getCategory(p.category)?.name || ''} ${p.category}`)
      const tags = norm((p.tags || []).join(' '))
      const desc = norm(`${p.description} ${p.catalogueTitle || ''}`)
      let score = 0
      for (const t of terms) {
        const stem = t.length > 3 && t.endsWith('s') ? t.slice(0, -1) : t
        let hit = 0
        if (name.includes(stem)) hit = 5
        else if (tags.includes(stem)) hit = 4
        else if (cat.includes(stem)) hit = 3
        else if (desc.includes(stem)) hit = 1
        if (!hit) return null
        score += hit
      }
      return { p, score }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.p)
}
