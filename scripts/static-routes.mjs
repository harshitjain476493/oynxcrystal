// GitHub Pages has no "send every page to index.html" rule, so after the build:
//  - copy index.html into a folder for every known page (so /product/x opens directly with status 200);
//  - write 404.html that sends any other path back to the app (?p=/path), which restores it.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const out = new URL('../build/', import.meta.url)
const sitemap = readFileSync(new URL('sitemap.xml', out), 'utf8')
const site = sitemap.match(/<loc>(.*?)<\/loc>/)[1].replace(/\/$/, '')
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].slice(site.length)).filter((p) => p && p !== '/')
for (const p of [...paths, '/cart', '/checkout', '/wishlist', '/order-sent']) {
  const dir = new URL(`.${p}/`, out)
  mkdirSync(dir, { recursive: true })
  copyFileSync(new URL('index.html', out), new URL('index.html', dir))
}
const base = (process.env.VITE_BASE || '/oynxcrystal/').replace(/\/$/, '')
writeFileSync(
  new URL('404.html', out),
  `<!doctype html><meta charset="utf-8"><title>ONYX CRYSTALS</title><script>
var b=${JSON.stringify(base)},l=location,p=l.pathname.indexOf(b)===0?l.pathname.slice(b.length):l.pathname;
l.replace(b+'/?p='+encodeURIComponent(p+l.search)+l.hash);
</script>`,
)
writeFileSync(new URL('.nojekyll', out), '')
console.log(`static routes: ${paths.length + 4} pages + 404.html`)
