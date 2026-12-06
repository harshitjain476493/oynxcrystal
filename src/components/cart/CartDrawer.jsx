import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ShoppingBag, X } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useUI } from '../../context/UIContext'
import { useLockBody, useEscape } from '../../hooks/useLockBody'
import CartLine from './CartLine'
import { formatPrice } from '../../utils/currency'

export default function CartDrawer() {
  const { items, count, subtotal } = useCart()
  const { cartOpen, closeCart } = useUI()
  const navigate = useNavigate()
  useLockBody(cartOpen)
  useEscape(cartOpen, closeCart)

  const go = (to) => {
    closeCart()
    navigate(to)
  }

  return (
    <AnimatePresence>
      {cartOpen && (
        <m.div className="fixed inset-0 z-[72]" initial="closed" animate="open" exit="closed">
          <m.div
            variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            onClick={closeCart}
          />
          <m.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            variants={{ open: { x: 0 }, closed: { x: '100%' } }}
            transition={{ type: 'tween', ease: [0.22, 1, 0.36, 1], duration: 0.45 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-ivory"
          >
            <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-line px-5 sm:px-7">
              <h2 className="font-serif text-[24px]">
                Your bag <span className="text-[15px] text-subtle tabular-nums">({count})</span>
              </h2>
              <button type="button" onClick={closeCart} aria-label="Close bag" className="-mr-2 grid h-11 w-11 place-items-center">
                <X size={21} strokeWidth={1.4} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <ShoppingBag size={34} strokeWidth={1} className="text-gold" />
                <p className="mt-5 font-serif text-[26px]">Your bag is empty</p>
                <p className="mt-2 text-[14px] text-muted">Pieces you add will appear here.</p>
                <button type="button" onClick={() => go('/shop')} className="btn-primary mt-8">
                  Start shopping
                </button>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-5 sm:px-7">
                  {items.map((item) => (
                    <CartLine key={item.key} item={item} compact onNavigate={closeCart} />
                  ))}
                </ul>
                <div className="pb-safe shrink-0 border-t border-line bg-porcelain px-5 pt-5 sm:px-7">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[12px] uppercase tracking-[0.18em] text-charcoal">Subtotal</span>
                    <span className="font-serif text-[24px] tabular-nums">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-1 text-[12.5px] text-muted">Shipping and payment are confirmed on WhatsApp.</p>
                  <button type="button" onClick={() => go('/checkout')} className="btn-primary mt-5 w-full">
                    Proceed to checkout
                  </button>
                  <div className="mt-3 flex items-center justify-between pb-1 text-[11.5px] uppercase tracking-[0.16em]">
                    <Link to="/cart" onClick={closeCart} className="link-underline py-2 text-charcoal">
                      View full bag
                    </Link>
                    <button type="button" onClick={closeCart} className="link-underline py-2 text-charcoal">
                      Continue shopping
                    </button>
                  </div>
                </div>
              </>
            )}
          </m.aside>
        </m.div>
      )}
    </AnimatePresence>
  )
}
