import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import ProductImage from '../product/ProductImage'
import QuantitySelector from '../ui/QuantitySelector'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'
import { formatPrice } from '../../utils/currency'
import { lineTotal } from '../../utils/pricing'

export default function CartLine({ item, compact = false, onNavigate }) {
  const { updateQuantity, removeItem, maxQty } = useCart()
  const { toast } = useToast()
  const variants = Object.entries(item.variants || {})

  return (
    <li className="flex gap-4 py-5">
      <Link to={`/product/${item.slug}`} onClick={onNavigate} className="shrink-0">
        <ProductImage src={item.image} alt={item.name} className={compact ? 'h-24 w-24' : 'h-28 w-28 sm:h-32 sm:w-32'} />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-serif text-[18px] leading-tight">
              <Link to={`/product/${item.slug}`} onClick={onNavigate} className="hover:text-gold-dark">
                {item.name}
              </Link>
            </h3>
            {variants.length > 0 && (
              <p className="mt-1 text-[12.5px] text-muted">{variants.map(([k, v]) => `${k}: ${v}`).join(' · ')}</p>
            )}
            <p className="mt-1 text-[13px] text-muted tabular-nums">{formatPrice(item.price)} each</p>
            {item.availability === 'out_of_stock' && <p className="mt-1 text-[12.5px] text-danger">Currently sold out, we will confirm on WhatsApp</p>}
          </div>
          <p className="shrink-0 text-[15px] font-medium tabular-nums">{formatPrice(lineTotal(item))}</p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <QuantitySelector
            size="sm"
            value={item.quantity}
            max={maxQty}
            onChange={(q) => updateQuantity(item.key, q)}
            label={`Quantity for ${item.name}`}
          />
          <button
            type="button"
            onClick={() => {
              removeItem(item.key)
              toast(`Removed ${item.name}`, { type: 'info' })
            }}
            className="inline-flex min-h-10 items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-muted transition hover:text-danger"
            aria-label={`Remove ${item.name} from bag`}
          >
            <Trash2 size={14} strokeWidth={1.5} />
            <span className="hidden sm:inline">Remove</span>
          </button>
        </div>
      </div>
    </li>
  )
}
