import { useCallback } from 'react'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useUI } from '../context/UIContext'
import { isAvailable } from '../components/product/Availability'

/** Adds to bag with consistent feedback. Products with variants open quick view first. */
export function useAddToCart() {
  const { addItem } = useCart()
  const { toast } = useToast()
  const { openQuickView } = useUI()

  return useCallback(
    (product, quantity = 1, variants = null) => {
      if (!isAvailable(product)) {
        toast(`${product.name} is currently sold out.`, { type: 'info' })
        return false
      }
      if (!variants && product.variants?.length) {
        openQuickView(product)
        return false
      }
      addItem(product, quantity, variants || {})
      toast(`Added to your bag: ${product.name}`, { action: { to: '/cart', label: 'View bag' } })
      return true
    },
    [addItem, toast, openQuickView],
  )
}
