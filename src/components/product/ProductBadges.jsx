import { discountPercent } from '../../utils/currency'

export const productBadges = (p) => {
  const badges = []
  if (p.availability === 'out_of_stock') badges.push({ label: 'Sold out', tone: 'dark' })
  else if (p.newArrival) badges.push({ label: 'New', tone: 'light' })
  if (p.bestseller && p.availability !== 'out_of_stock') badges.push({ label: 'Bestseller', tone: 'gold' })
  const off = discountPercent(p.price, p.originalPrice)
  if (off >= 50 && p.availability !== 'out_of_stock') badges.push({ label: `${off}% off`, tone: 'rose' })
  return badges.slice(0, 2)
}

const tones = {
  light: 'bg-ivory/95 text-ink',
  gold: 'bg-gold text-ivory',
  dark: 'bg-ink text-ivory',
  rose: 'bg-ivory/95 text-rose',
}

export default function ProductBadges({ product, className = '' }) {
  const badges = productBadges(product)
  if (!badges.length) return null
  return (
    <div className={`flex flex-col items-start gap-1.5 ${className}`}>
      {badges.map((b) => (
        <span key={b.label} className={`px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.18em] ${tones[b.tone]}`}>
          {b.label}
        </span>
      ))}
    </div>
  )
}
