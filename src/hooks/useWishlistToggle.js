import { useCallback } from 'react'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'

export function useWishlistToggle() {
  const { toggle, has } = useWishlist()
  const { toast } = useToast()
  const onToggle = useCallback(
    (product) => {
      const added = toggle(product.id)
      toast(added ? `Saved to wishlist: ${product.name}` : 'Removed from wishlist', {
        type: added ? 'success' : 'info',
        action: added ? { to: '/wishlist', label: 'View' } : undefined,
      })
    },
    [toggle, toast],
  )
  return { onToggle, has }
}
