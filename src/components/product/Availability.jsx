import { cn } from '../../utils/cn'

const map = {
  in_stock: { label: 'In stock', dot: 'bg-success' },
  low_stock: { label: 'Only a few left', dot: 'bg-gold' },
  out_of_stock: { label: 'Currently sold out', dot: 'bg-danger' },
}

export const isAvailable = (p) => p.availability !== 'out_of_stock'

export default function Availability({ value, className = '' }) {
  const s = map[value] || map.in_stock
  return (
    <span className={cn('inline-flex items-center gap-2 text-[12.5px] text-charcoal', className)}>
      <span className={cn('h-1.5 w-1.5 rounded-full', s.dot)} aria-hidden="true" />
      {s.label}
    </span>
  )
}
