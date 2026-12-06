import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import Seo from '../components/Seo'
import PageHeader from '../components/PageHeader'
import ProductGrid from '../components/product/ProductGrid'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export default function Wishlist() {
  const { items } = useWishlist()
  const { addItem } = useCart()
  const { toast } = useToast()
  const addable = items.filter((p) => p.availability !== 'out_of_stock' && !p.variants?.length)

  const addAll = () => {
    addable.forEach((p) => addItem(p, 1, {}))
    toast(`Added ${addable.length} ${addable.length === 1 ? 'piece' : 'pieces'} to your bag`, { action: { to: '/cart', label: 'View bag' } })
  }

  return (
    <>
      <Seo title="Wishlist" path="/wishlist" noindex />
      <PageHeader
        title="Your wishlist"
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]}
        intro="Pieces you’ve saved, kept on this device so you can come back to them any time."
      >
        {addable.length > 1 && (
          <button type="button" onClick={addAll} className="btn-primary mt-8">Add all to bag</button>
        )}
      </PageHeader>
      <div className="container-luxe py-12 lg:py-16">
        {items.length ? (
          <ProductGrid products={items} />
        ) : (
          <div className="flex flex-col items-center py-16 text-center">
            <Heart size={36} strokeWidth={0.9} className="text-gold" />
            <h2 className="mt-6 text-[34px]">Nothing saved yet</h2>
            <p className="mt-2 max-w-sm text-[15px] text-muted">Tap the heart on any piece to save it here.</p>
            <Link to="/shop" className="btn-primary mt-9">Browse the collection</Link>
          </div>
        )}
      </div>
    </>
  )
}
