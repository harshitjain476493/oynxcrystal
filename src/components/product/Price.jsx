import { formatPrice, discountPercent } from '../../utils/currency'
import { cn } from '../../utils/cn'

export default function Price({ price, originalPrice, size = 'md', showSaving = false, className = '' }) {
  const off = discountPercent(price, originalPrice)
  const big = size === 'lg'
  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-2.5 gap-y-1', className)}>
      <span className={cn('tabular-nums text-ink', big ? 'font-serif text-[30px] font-medium' : 'text-[15px] font-medium')}>
        <span className="sr-only">Price: </span>
        {formatPrice(price)}
      </span>
      {off > 0 && (
        <>
          <s className={cn('tabular-nums text-subtle', big ? 'text-[17px]' : 'text-[13px]')}>
            <span className="sr-only">Original price: </span>
            {formatPrice(originalPrice)}
          </s>
          {showSaving && (
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-rose">{off}% off</span>
          )}
        </>
      )}
    </div>
  )
}
