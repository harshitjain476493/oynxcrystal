// Builds public/sitemap.xml and public/robots.txt from the catalogue + SITE.url.
// Runs automatically before every `npm run build` (see "prebuild" in package.json).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { categories } from '../src/data/categories.js'
import { SITE } from '../src/config/site.js'

const dir = new URL('../src/content/products/', import.meta.url)
const products = readdirSync(dir)
  .filter((f) => f.endsWith('.json'))
  .map((f) => ({ slug: f.replace(/\.json$/, ''), ...JSON.parse(readFileSync(new URL(f, dir), 'utf8')) }))
  .filter((p) => !p.hidden)

const today = new Date().toISOString().slice(0, 10)
const paths = [
  '/', '/shop', '/about', '/contact', '/faq', '/shipping-returns', '/privacy-policy', '/terms',
  ...categories.map((c) => `/collections/${c.slug}`),
  ...products.map((p) => `/product/${p.slug}`),
]
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE.url}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
writeFileSync(
  new URL('../public/robots.txt', import.meta.url),
  `User-agent: *\nAllow: /\nDisallow: /checkout\nDisallow: /order-sent\nDisallow: /cart\nDisallow: /admin\n\nSitemap: ${SITE.url}/sitemap.xml\n`,
)
console.log(`sitemap.xml: ${paths.length} URLs`)
