import { Link } from 'react-router-dom'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import CartLine from '../components/cart/CartLine'
import OrderSummary from '../components/cart/OrderSummary'
import OrderNote from '../components/cart/OrderNote'
import ProductGrid from '../components/product/ProductGrid'
import SectionHeading from '../components/ui/SectionHeading'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { bestsellerProducts } from '../data/products'

export default function Cart() {
  const { items, count, clearCart } = useCart()
  const { toast } = useToast()

  if (!items.length) {
    return (
      <>
        <Seo title="Your Bag" path="/cart" noindex />
        <div className="container-luxe flex flex-col items-center py-24 text-center lg:py-32">
          <ShoppingBag size={40} strokeWidth={0.9} className="text-gold" />
          <h1 className="display mt-6 text-[44px] sm:text-[56px]">Your bag is empty</h1>
          <p className="mt-3 max-w-sm text-[15px] text-muted">Discover pendants, earrings, bracelets and gift hampers made for every day.</p>
          <Link to="/shop" className="btn-primary mt-10">Start shopping</Link>
        </div>
        <section className="border-t border-line bg-porcelain py-16 lg:py-24">
          <div className="container-luxe">
            <SectionHeading eyebrow="Need inspiration?" title="Most loved pieces" />
            <ProductGrid products={bestsellerProducts().slice(0, 4)} animate={false} />
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <Seo title="Your Bag" path="/cart" noindex />
      <PageHeader title="Your bag" crumbs={[{ label: 'Home', to: '/' }, { label: 'Bag' }]} intro={`${count} ${count === 1 ? 'item' : 'items'} ready for checkout.`} />
      <div className="container-luxe py-10 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="hidden justify-between border-b border-ink/80 pb-3 text-[11px] uppercase tracking-[0.2em] text-charcoal sm:flex">
              <span>Product</span>
              <span>Total</span>
            </div>
            <ul className="divide-y divide-line border-b border-line">
              {items.map((item) => (
                <CartLine key={item.key} item={item} />
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <Link to="/shop" className="inline-flex min-h-11 items-center gap-2 text-[12px] uppercase tracking-[0.16em] text-charcoal link-underline">
                <ArrowLeft size={14} strokeWidth={1.4} /> Continue shopping
              </Link>
              <button
                type="button"
                onClick={() => {
                  clearCart()
                  toast('Your bag has been cleared', { type: 'info' })
                }}
                className="min-h-11 text-[12px] uppercase tracking-[0.16em] text-muted transition hover:text-danger"
              >
                Clear bag
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <OrderSummary items={items} showChecker>
                <Link to="/checkout" className="btn-primary mt-7 w-full">Proceed to checkout</Link>
              </OrderSummary>
              <OrderNote className="mt-4" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
