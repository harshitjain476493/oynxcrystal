import { Minus, Plus } from 'lucide-react'
import { cn } from '../../utils/cn'

export default function QuantitySelector({ value, onChange, min = 1, max = 10, size = 'md', label = 'Quantity' }) {
  const h = size === 'sm' ? 'h-9' : 'h-12'
  const w = size === 'sm' ? 'w-9' : 'w-11'
  return (
    <div className={cn('inline-flex items-center border border-line bg-white/60', h)} role="group" aria-label={label}>
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className={cn('grid h-full place-items-center text-charcoal transition hover:text-gold-dark disabled:opacity-30', w)}
      >
        <Minus size={14} strokeWidth={1.5} />
      </button>
      <input
        type="number"
        inputMode="numeric"
        aria-label={label}
        min={min}
        max={max}
        value={value}
        onChange={(e) => {
          const n = parseInt(e.target.value, 10)
          if (!Number.isNaN(n)) onChange(Math.max(min, Math.min(max, n)))
        }}
        className={cn(
          'h-full w-10 border-x border-line bg-transparent text-center text-[14px] tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
        )}
      />
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className={cn('grid h-full place-items-center text-charcoal transition hover:text-gold-dark disabled:opacity-30', w)}
      >
        <Plus size={14} strokeWidth={1.5} />
      </button>
    </div>
  )
}
